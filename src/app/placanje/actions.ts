"use server";

import { redirect } from "next/navigation";
import { sendOrderEmails, type OrderEmailData } from "@/lib/order-email";
import { createOrderAccessToken } from "@/lib/order-access";
import { getDeliveryPriceForSubtotal, isPayspotEnabled } from "@/lib/order-settings";
import { getKalbiotikUnitPrice, KALBIOTIK_PRODUCT_ID } from "@/lib/kalbiotik";
import { createPayspotOrderId } from "@/lib/payspot";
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
  source: string | null;
  phabis_id: string | null;
  phabis_article_type_code: number | null;
};

type MetadataRow = {
  product_id: string;
  custom_title: string | null;
  is_hidden: boolean;
  webshop_price: number | null;
  is_on_sale: boolean;
  sale_price: number | null;
  sale_start_date: string | null;
  sale_end_date: string | null;
};

type CatalogSettingsRow = {
  active_source: "phabis" | "wordpress";
};

const MAX_CART_LINES = 100;
const MAX_ITEM_QUANTITY = 99;

export async function createOrder(formData: FormData) {
  if (String(formData.get("website") ?? "").trim()) {
    redirect("/");
  }

  const supabase = getSupabaseAdmin();
  const rawCartItems = String(formData.get("cartItems") ?? "[]");
  const submittedItems = rawCartItems.length <= 20_000 ? parseCartItems(rawCartItems) : [];

  if (!supabase || !submittedItems.length) {
    redirect("/korpa");
  }

  const customer = getCustomerData(formData);
  if (!customer || formData.get("termsAccepted") !== "on") {
    redirect("/placanje?error=validation");
  }

  const productIds = submittedItems.map((item) => item.id);
  const [
    { data: products, error: productsError },
    { data: metadata, error: metadataError },
    { data: catalogSettings, error: catalogSettingsError },
  ] = await Promise.all([
    supabase
      .from("products")
      .select("id, sku, slug, name, price, stock, is_active, source, phabis_id, phabis_article_type_code")
      .in("id", productIds),
    supabase
      .from("product_ecommerce_metadata")
      .select("product_id, custom_title, is_hidden, webshop_price, is_on_sale, sale_price, sale_start_date, sale_end_date")
      .in("product_id", productIds),
    supabase.from("catalog_settings").select("active_source").eq("key", "catalog").maybeSingle(),
  ]);

  if (productsError || metadataError || catalogSettingsError) {
    console.error("Failed to validate checkout cart", productsError || metadataError || catalogSettingsError);
    redirect("/placanje");
  }

  const activeSource = (catalogSettings as CatalogSettingsRow | null)?.active_source ?? "phabis";
  const metadataByProductId = new Map(((metadata ?? []) as MetadataRow[]).map((row) => [row.product_id, row]));
  const quantityByProductId = new Map(submittedItems.map((item) => [item.id, item.quantity]));
  const validatedItems = ((products ?? []) as ProductRow[])
    .map((product) => {
      const quantity = quantityByProductId.get(product.id) ?? 0;
      const productMetadata = metadataByProductId.get(product.id);
      const isValidSource =
        product.id === KALBIOTIK_PRODUCT_ID ||
        (product.source === activeSource &&
          (activeSource === "wordpress" || (product.phabis_id && product.phabis_article_type_code === 2858)));

      if (
        !isValidSource ||
        !product.is_active ||
        product.stock <= 0 ||
        productMetadata?.is_hidden !== false ||
        quantity <= 0
      ) {
        return null;
      }

      const safeQuantity = Math.min(quantity, Math.floor(Number(product.stock)), MAX_ITEM_QUANTITY);
      if (safeQuantity <= 0) return null;

      const price =
        product.id === KALBIOTIK_PRODUCT_ID
          ? getKalbiotikUnitPrice(safeQuantity)
          : getCheckoutPrice(product, productMetadata);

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

  const paymentMethod = normalizePaymentMethod(String(formData.get("payment") ?? "pouzecem"));
  const marketingConsent = formData.get("marketingConsent") === "on";
  const subtotal = validatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryPrice = getDeliveryPriceForSubtotal(subtotal);
  const total = subtotal + deliveryPrice;
  const orderAccess = createOrderAccessToken();
  const payspotOrderId = paymentMethod === "kartica" ? createPayspotOrderId() : null;

  const orderPayload = {
    customer_name: customer.name,
    phone: customer.phone,
    email: customer.email,
    address: customer.address,
    city: customer.city,
    postal_code: customer.postalCode,
    payment_method: paymentMethod,
    delivery_price: deliveryPrice,
    subtotal,
    total,
    status: paymentMethod === "kartica" ? "payment_pending" : "new",
    note: customer.note,
    marketing_consent: marketingConsent,
    access_token_hash: orderAccess.hash,
    payspot_order_id: payspotOrderId,
  };

  let { data: order, error } = await supabase.from("orders").insert(orderPayload).select("id, payspot_order_id").single();

  if (error && isMissingMarketingConsentColumn(error)) {
    const fallbackPayload: Omit<typeof orderPayload, "marketing_consent"> & { marketing_consent?: boolean } = {
      ...orderPayload,
    };
    delete fallbackPayload.marketing_consent;
    const fallbackResult = await supabase.from("orders").insert(fallbackPayload).select("id, payspot_order_id").single();
    order = fallbackResult.data;
    error = fallbackResult.error;
  }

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
    const { error: cleanupError } = await supabase.from("orders").delete().eq("id", order.id);
    if (cleanupError) console.error("Failed to clean up incomplete order", cleanupError);
    redirect("/placanje");
  }

  const emailOrder: OrderEmailData = {
    id: order.id,
    customerName: customer.name,
    phone: customer.phone,
    email: customer.email,
    address: customer.address,
    city: customer.city,
    postalCode: customer.postalCode,
    paymentMethod,
    deliveryPrice,
    subtotal,
    total,
    note: customer.note,
    marketingConsent,
    items: validatedItems.map((item) => ({
      name: item.metadata?.custom_title || item.product.name,
      sku: item.product.sku ?? item.product.slug,
      price: item.price,
      quantity: item.quantity,
    })),
  };

  if (paymentMethod === "pouzecem") {
    try {
      await sendOrderEmails(emailOrder);
    } catch (emailError) {
      console.error("Failed to send order emails", emailError);
    }
  }

  redirect(
    paymentMethod === "kartica"
      ? `/placanje/payspot?order=${order.id}&token=${encodeURIComponent(orderAccess.token)}`
      : `/porudzbina-uspesna?order=${order.id}`
  );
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
  const regularPrice = Number(metadata?.webshop_price ?? product.price);
  if (!metadata?.is_on_sale || !metadata.sale_price) return regularPrice;

  const now = Date.now();
  const starts = metadata.sale_start_date ? Date.parse(metadata.sale_start_date) : null;
  const ends = metadata.sale_end_date ? Date.parse(metadata.sale_end_date) : null;
  const isActive = (!starts || starts <= now) && (!ends || ends >= now);

  const salePrice = Number(metadata.sale_price);
  return isActive && salePrice < regularPrice ? salePrice : regularPrice;
}

function sanitizeText(value: FormDataEntryValue | null, maxLength: number) {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, maxLength);
}

function getCustomerData(formData: FormData) {
  const customer = {
    name: sanitizeText(formData.get("ime-i-prezime"), 120),
    phone: sanitizeText(formData.get("telefon"), 40),
    email: sanitizeText(formData.get("email"), 160),
    address: sanitizeText(formData.get("adresa"), 240),
    city: sanitizeText(formData.get("grad"), 120),
    postalCode: sanitizeText(formData.get("postanski-broj"), 20) || null,
    note: sanitizeText(formData.get("note"), 1000) || null,
  };

  if (!customer.name || !customer.phone || !customer.email || !customer.address || !customer.city) {
    return null;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
    return null;
  }

  return customer;
}

function normalizePaymentMethod(value: string): OrderEmailData["paymentMethod"] {
  return value === "kartica" && isPayspotEnabled() ? "kartica" : "pouzecem";
}

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function isMissingMarketingConsentColumn(error: { code?: string; message?: string }) {
  return error.code === "42703" && (error.message ?? "").includes("marketing_consent");
}
