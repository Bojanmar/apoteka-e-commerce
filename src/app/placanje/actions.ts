"use server";

import { redirect } from "next/navigation";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

type SubmittedCartItem = {
  id: string;
  quantity: number;
};

type ProductRow = {
  id: string;
  sku: string | null;
  slug: string;
  name: string;
  price: number;
  stock: number;
  is_active: boolean;
  phabis_id: string | null;
};

type MetadataRow = {
  product_id: string;
  custom_title: string | null;
  is_hidden: boolean;
  is_on_sale: boolean;
  sale_price: number | null;
  sale_start_date: string | null;
  sale_end_date: string | null;
};

const DELIVERY_PRICE = 390;
const MAX_CART_LINES = 100;
const MAX_ITEM_QUANTITY = 99;

export async function createOrder(formData: FormData) {
  const supabase = getSupabaseAdmin();
  const submittedItems = parseCartItems(String(formData.get("cartItems") ?? "[]"));

  if (!supabase || !submittedItems.length) {
    redirect("/korpa");
  }

  const productIds = submittedItems.map((item) => item.id);
  const [{ data: products, error: productsError }, { data: metadata, error: metadataError }] = await Promise.all([
    supabase
      .from("products")
      .select("id, sku, slug, name, price, stock, is_active, phabis_id")
      .in("id", productIds),
    supabase
      .from("product_ecommerce_metadata")
      .select("product_id, custom_title, is_hidden, is_on_sale, sale_price, sale_start_date, sale_end_date")
      .in("product_id", productIds),
  ]);

  if (productsError || metadataError) {
    console.error("Failed to validate checkout cart", productsError || metadataError);
    redirect("/placanje");
  }

  const metadataByProductId = new Map(((metadata ?? []) as MetadataRow[]).map((row) => [row.product_id, row]));
  const quantityByProductId = new Map(submittedItems.map((item) => [item.id, item.quantity]));
  const validatedItems = ((products ?? []) as ProductRow[])
    .map((product) => {
      const quantity = quantityByProductId.get(product.id) ?? 0;
      const productMetadata = metadataByProductId.get(product.id);

      if (!product.phabis_id || !product.is_active || product.stock <= 0 || productMetadata?.is_hidden || quantity <= 0) {
        return null;
      }

      const safeQuantity = Math.min(quantity, Math.floor(Number(product.stock)), MAX_ITEM_QUANTITY);
      if (safeQuantity <= 0) return null;

      const price = getCheckoutPrice(product, productMetadata);

      return {
        product,
        metadata: productMetadata,
        quantity: safeQuantity,
        price,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  if (!validatedItems.length) {
    redirect("/korpa");
  }

  const subtotal = validatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryPrice = subtotal > 0 ? DELIVERY_PRICE : 0;
  const total = subtotal + deliveryPrice;

  const { data: order, error } = await supabase
    .from("orders")
    .insert({
      customer_name: sanitizeText(formData.get("ime-i-prezime"), 120),
      phone: sanitizeText(formData.get("telefon"), 40),
      email: sanitizeText(formData.get("email"), 160),
      address: sanitizeText(formData.get("adresa"), 240),
      city: sanitizeText(formData.get("grad"), 120),
      postal_code: sanitizeText(formData.get("postanski-broj"), 20),
      payment_method: normalizePaymentMethod(String(formData.get("payment") ?? "pouzecem")),
      delivery_price: deliveryPrice,
      subtotal,
      total,
      status: "new",
      note: sanitizeText(formData.get("note"), 1000),
    })
    .select("id")
    .single();

  if (error || !order) {
    console.error("Failed to create order", error);
    redirect("/placanje");
  }

  const { error: itemsError } = await supabase.from("order_items").insert(
    validatedItems.map((item) => ({
      order_id: order.id,
      product_id: item.product.id,
      product_name_snapshot: item.metadata?.custom_title || item.product.name,
      sku_snapshot: item.product.sku ?? item.product.slug,
      price_snapshot: item.price,
      quantity: item.quantity,
    }))
  );

  if (itemsError) {
    console.error("Failed to create order items", itemsError);
    redirect("/placanje");
  }

  redirect(`/korpa?order=${order.id}`);
}

function parseCartItems(value: string): SubmittedCartItem[] {
  try {
    const parsed = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];

    const quantitiesById = new Map<string, number>();
    for (const item of parsed.slice(0, MAX_CART_LINES)) {
      const id = String(item.id ?? "");
      const quantity = Math.min(Math.max(Math.floor(Number(item.quantity ?? 0)), 0), MAX_ITEM_QUANTITY);
      if (!isUuid(id) || quantity <= 0) continue;
      quantitiesById.set(id, (quantitiesById.get(id) ?? 0) + quantity);
    }

    return Array.from(quantitiesById.entries()).map(([id, quantity]) => ({
      id,
      quantity: Math.min(quantity, MAX_ITEM_QUANTITY),
    }));
  } catch {
    return [];
  }
}

function getCheckoutPrice(product: ProductRow, metadata?: MetadataRow) {
  if (!metadata?.is_on_sale || !metadata.sale_price) return Number(product.price);

  const now = Date.now();
  const starts = metadata.sale_start_date ? Date.parse(metadata.sale_start_date) : null;
  const ends = metadata.sale_end_date ? Date.parse(metadata.sale_end_date) : null;
  const isActive = (!starts || starts <= now) && (!ends || ends >= now);

  return isActive ? Number(metadata.sale_price) : Number(product.price);
}

function sanitizeText(value: FormDataEntryValue | null, maxLength: number) {
  return String(value ?? "").trim().slice(0, maxLength);
}

function normalizePaymentMethod(value: string) {
  return value === "kartica" ? "kartica" : "pouzecem";
}

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{12}$/i.test(value);
}
