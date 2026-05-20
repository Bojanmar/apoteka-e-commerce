"use server";

import { redirect } from "next/navigation";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

type SubmittedCartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  slug?: string;
};

export async function createOrder(formData: FormData) {
  const supabase = getSupabaseAdmin();
  const items = parseCartItems(String(formData.get("cartItems") ?? "[]"));

  if (!supabase || !items.length) {
    redirect("/korpa");
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryPrice = subtotal > 0 ? 390 : 0;
  const total = subtotal + deliveryPrice;

  const { data: order, error } = await supabase
    .from("orders")
    .insert({
      customer_name: String(formData.get("ime-i-prezime") ?? ""),
      phone: String(formData.get("telefon") ?? ""),
      email: String(formData.get("email") ?? ""),
      address: String(formData.get("adresa") ?? ""),
      city: String(formData.get("grad") ?? ""),
      postal_code: String(formData.get("postanski-broj") ?? ""),
      payment_method: String(formData.get("payment") ?? "pouzecem"),
      delivery_price: deliveryPrice,
      subtotal,
      total,
      status: "new",
      note: String(formData.get("note") ?? ""),
    })
    .select("id")
    .single();

  if (error || !order) {
    console.error("Failed to create order", error);
    redirect("/placanje");
  }

  await supabase.from("order_items").insert(
    items.map((item) => ({
      order_id: order.id,
      product_id: isUuid(item.id) ? item.id : null,
      product_name_snapshot: item.name,
      sku_snapshot: item.slug ?? item.id,
      price_snapshot: item.price,
      quantity: item.quantity,
    }))
  );

  redirect(`/korpa?order=${order.id}`);
}

function parseCartItems(value: string): SubmittedCartItem[] {
  try {
    const parsed = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .map((item) => ({
        id: String(item.id ?? ""),
        name: String(item.name ?? ""),
        price: Number(item.price ?? 0),
        quantity: Number(item.quantity ?? 0),
        slug: item.slug ? String(item.slug) : undefined,
      }))
      .filter((item) => item.id && item.name && item.price >= 0 && item.quantity > 0);
  } catch {
    return [];
  }
}

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
