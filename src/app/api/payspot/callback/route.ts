import { sendPaymentConfirmationEmails } from "@/lib/order-email";
import { getOrderWithItemsByPayspotOrderId } from "@/lib/orders";
import {
  formatPayspotAmount,
  getPayspotCallbackPaymentType,
  isPayspotPaymentSuccessful,
  normalizePayspotCallback,
  verifyPayspotCallback,
} from "@/lib/payspot";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(
    {
      success: true,
      service: "payspot-callback",
      status: "ready",
      callbackMethod: "POST",
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await parseRequestBody(request);
  } catch {
    return Response.json({ success: false }, { status: 400 });
  }

  const callback = normalizePayspotCallback(raw);
  const paymentType = getPayspotCallbackPaymentType(callback);
  const isHashValid = verifyPayspotCallback(callback);

  if (!paymentType || !isHashValid) {
    console.warn("Rejected Payspot callback with invalid hash", { orderID: callback.orderID });
    return Response.json({ success: false }, { status: 401 });
  }

  const data = await getOrderWithItemsByPayspotOrderId(callback.orderID);
  const supabase = getSupabaseAdmin();
  if (!data || !supabase || data.order.payment_method !== "kartica") {
    return Response.json({ success: false }, { status: 404 });
  }

  let amountMatches = false;
  try {
    amountMatches = formatPayspotAmount(data.emailOrder.total) === formatPayspotAmount(callback.amount);
  } catch {
    return Response.json({ success: false }, { status: 400 });
  }
  const currencyMatches = callback.currency === "941";
  if (!amountMatches || !currencyMatches) {
    console.error("Rejected Payspot callback with mismatched order data", {
      orderID: callback.orderID,
      amountMatches,
      currencyMatches,
    });
    return Response.json({ success: false }, { status: 400 });
  }

  const isSuccessful = isPayspotPaymentSuccessful(callback, paymentType);
  if (data.order.status === "paid" && !isSuccessful) {
    return Response.json({ success: true });
  }

  const { data: transaction, error: transactionError } = await supabase
    .from("payment_transactions")
    .upsert(
      {
        order_id: data.order.id,
        provider: "payspot",
        provider_order_id: callback.orderID,
        payment_type: paymentType,
        transaction_id: callback.transactionID ?? null,
        shop_id: callback.shopID ?? null,
        terminal_id: callback.terminalID ?? process.env.PAYSPOT_TERMINAL_ID?.trim() ?? null,
        authorization_number: callback.authNumber ?? null,
        amount: Number(callback.amount),
        currency: callback.currency,
        result: callback.result,
        transaction_status: isSuccessful ? "paid" : "failed",
        transaction_date: callback.transactionDate ?? null,
        masked_pan: callback.maskedPan ?? null,
        card_brand: callback.cardBrand ?? null,
        raw_callback: raw,
        hash_verified: true,
      },
      { onConflict: "provider,provider_order_id" }
    )
    .select("id, email_sent_at")
    .single();

  if (transactionError || !transaction) {
    console.error("Failed to save Payspot callback", transactionError);
    return Response.json({ success: false }, { status: 500 });
  }

  await supabase
    .from("orders")
    .update({ status: isSuccessful ? "paid" : "payment_failed", updated_at: new Date().toISOString() })
    .eq("id", data.order.id);

  if (isSuccessful && !transaction.email_sent_at) {
    const claimedAt = new Date().toISOString();
    const { data: claimed } = await supabase
      .from("payment_transactions")
      .update({ email_sent_at: claimedAt })
      .eq("id", transaction.id)
      .is("email_sent_at", null)
      .select("id")
      .maybeSingle();

    if (claimed) {
      try {
        await sendPaymentConfirmationEmails(data.emailOrder, {
          paymentType,
          transactionId: callback.transactionID ?? "-",
          authorizationNumber: callback.authNumber ?? "-",
          transactionDate: callback.transactionDate ?? new Date().toISOString(),
          result: callback.result,
          maskedPan: callback.maskedPan,
          cardBrand: callback.cardBrand,
        });
      } catch (error) {
        await supabase.from("payment_transactions").update({ email_sent_at: null }).eq("id", transaction.id).eq("email_sent_at", claimedAt);
        console.error("Failed to send Payspot payment confirmation", error);
      }
    }
  }

  return Response.json({ success: true });
}

async function parseRequestBody(request: Request): Promise<Record<string, unknown>> {
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    const value = await request.json();
    return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  }

  const formData = await request.formData();
  return Object.fromEntries(formData.entries());
}
