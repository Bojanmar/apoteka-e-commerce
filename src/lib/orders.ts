import type { OrderEmailData } from "@/lib/order-email";
import { verifyOrderAccessToken } from "@/lib/order-access";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

type OrderRow = {
  id: string;
  customer_name: string;
  phone: string;
  email: string | null;
  address: string;
  city: string;
  postal_code: string | null;
  payment_method: "pouzecem" | "kartica";
  delivery_price: number;
  subtotal: number;
  total: number;
  status: string;
  note: string | null;
  marketing_consent: boolean | null;
  access_token_hash: string | null;
  payspot_order_id: string | null;
};

type OrderItemRow = {
  product_name_snapshot: string;
  sku_snapshot: string | null;
  price_snapshot: number;
  quantity: number;
};

export async function getOrderWithItems(orderId: string) {
  const supabase = getSupabaseAdmin();
  if (!supabase || !isUuid(orderId)) return null;

  const [{ data: order, error: orderError }, { data: items, error: itemsError }] = await Promise.all([
    supabase.from("orders").select("*").eq("id", orderId).single(),
    supabase
      .from("order_items")
      .select("product_name_snapshot, sku_snapshot, price_snapshot, quantity")
      .eq("order_id", orderId),
  ]);

  if (orderError || itemsError || !order) return null;

  const row = order as OrderRow;
  const emailOrder: OrderEmailData = {
    id: row.id,
    customerName: row.customer_name,
    phone: row.phone,
    email: row.email,
    address: row.address,
    city: row.city,
    postalCode: row.postal_code,
    paymentMethod: row.payment_method,
    deliveryPrice: Number(row.delivery_price),
    subtotal: Number(row.subtotal),
    total: Number(row.total),
    note: row.note,
    marketingConsent: Boolean(row.marketing_consent),
    items: ((items ?? []) as OrderItemRow[]).map((item) => ({
      name: item.product_name_snapshot,
      sku: item.sku_snapshot,
      price: Number(item.price_snapshot),
      quantity: Number(item.quantity),
    })),
  };

  return {
    order: row,
    emailOrder,
  };
}

export async function getPublicOrderWithItems(orderId: string, token?: string) {
  const data = await getOrderWithItems(orderId);
  if (!data || !verifyOrderAccessToken(token, data.order.access_token_hash)) return null;
  return data;
}

export async function getOrderWithItemsByPayspotOrderId(payspotOrderId: string) {
  const supabase = getSupabaseAdmin();
  if (!supabase || !isPayspotOrderId(payspotOrderId)) return null;

  const { data, error } = await supabase.from("orders").select("id").eq("payspot_order_id", payspotOrderId).single();
  return error || !data ? null : getOrderWithItems(data.id);
}

export async function getPaymentTransaction(orderId: string) {
  const supabase = getSupabaseAdmin();
  if (!supabase || !isUuid(orderId)) return null;

  const { data, error } = await supabase
    .from("payment_transactions")
    .select(
      "payment_type, transaction_id, shop_id, terminal_id, authorization_number, amount, currency, result, transaction_status, transaction_date, masked_pan, card_brand"
    )
    .eq("order_id", orderId)
    .eq("provider", "payspot")
    .maybeSingle();

  return error ? null : data;
}

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function isPayspotOrderId(value: string) {
  return /^KP[0-9A-F]{18}$/.test(value);
}
