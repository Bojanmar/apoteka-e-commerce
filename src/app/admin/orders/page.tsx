import { updateOrderStatus } from "@/app/admin/actions";
import { AdminShell } from "@/components/admin-shell";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

type OrderRow = {
  id: string;
  customer_name: string;
  phone: string;
  email: string | null;
  address: string;
  city: string;
  postal_code: string | null;
  payment_method: string;
  delivery_price: number;
  subtotal: number;
  total: number;
  status: string;
  note: string | null;
  created_at: string;
};

type PaymentRow = {
  order_id: string;
  transaction_id: string | null;
  authorization_number: string | null;
  result: string;
  transaction_date: string | null;
  masked_pan: string | null;
  card_brand: string | null;
};

async function getOrders() {
  const supabase = getSupabaseAdmin();
  if (!supabase) return { orders: [] as OrderRow[], payments: new Map<string, PaymentRow>() };

  const [{ data: orders, error: ordersError }, { data: payments, error: paymentsError }] = await Promise.all([
    supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(100),
    supabase
      .from("payment_transactions")
      .select("order_id, transaction_id, authorization_number, result, transaction_date, masked_pan, card_brand"),
  ]);

  if (ordersError) {
    console.error("Failed to load orders", ordersError);
    return { orders: [] as OrderRow[], payments: new Map<string, PaymentRow>() };
  }
  if (paymentsError) console.error("Failed to load payment transactions", paymentsError);

  return {
    orders: (orders ?? []) as OrderRow[],
    payments: new Map(((payments ?? []) as PaymentRow[]).map((payment) => [payment.order_id, payment])),
  };
}

export default async function AdminOrdersPage() {
  const { orders, payments } = await getOrders();

  return (
    <AdminShell>
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6F8F72]">Orders admin</p>
        <h2 className="mt-3 text-4xl font-light tracking-[-0.05em]">Porudzbine.</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#6D665B]">
          Pregled porudzbina iz checkout toka, sa osnovnim podacima kupca, placanjem i statusom obrade.
        </p>
      </div>

      {!isSupabaseConfigured() ? <EmptyNotice text="Supabase nije povezan, pa nema realnih porudzbina za prikaz." /> : null}

      <div className="mt-8 overflow-x-auto border border-[#ECE6DD] bg-[#FDFCF8]">
        <table className="w-full min-w-[980px] text-left text-sm">
          <thead className="border-b border-[#ECE6DD] text-[10px] uppercase tracking-[0.2em] text-[#6F8F72]">
            <tr>
              <th className="px-4 py-4">Kupac</th>
              <th className="px-4 py-4">Adresa</th>
              <th className="px-4 py-4">Placanje</th>
              <th className="px-4 py-4">Ukupno</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">Datum</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECE6DD]">
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="px-4 py-4">
                  <p className="font-medium text-[#1F2A44]">{order.customer_name}</p>
                  <p className="mt-1 text-xs text-[#6D665B]">{order.phone}</p>
                  <p className="text-xs text-[#6D665B]">{order.email}</p>
                </td>
                <td className="px-4 py-4 text-xs text-[#6D665B]">
                  {order.address}, {order.city} {order.postal_code}
                  {order.note ? <p className="mt-1 text-[#7A746B]">Napomena: {order.note}</p> : null}
                </td>
                <td className="px-4 py-4 text-xs text-[#6D665B]">
                  <p>{order.payment_method === "kartica" ? "Kartica" : "Pouzecem"}</p>
                  <p>Dostava: {order.delivery_price} RSD</p>
                  {payments.get(order.id) ? (
                    <>
                      <p className="mt-2">Transakcija: {payments.get(order.id)?.transaction_id || "-"}</p>
                      <p>Autorizacija: {payments.get(order.id)?.authorization_number || "-"}</p>
                      <p>Rezultat: {payments.get(order.id)?.result}</p>
                      <p>{[payments.get(order.id)?.card_brand, payments.get(order.id)?.masked_pan].filter(Boolean).join(" ")}</p>
                    </>
                  ) : null}
                </td>
                <td className="px-4 py-4 text-[#1F2A44]">
                  <p>{order.total} RSD</p>
                  <p className="mt-1 text-xs text-[#6D665B]">Proizvodi: {order.subtotal} RSD</p>
                </td>
                <td className="px-4 py-4">
                  <form action={updateOrderStatus} className="flex gap-2">
                    <input type="hidden" name="orderId" value={order.id} />
                    <select name="status" defaultValue={order.status} className="h-9 border border-[#ECE6DD] bg-transparent px-2 text-xs">
                      {["payment_pending", "paid", "payment_failed"].includes(order.status) ? (
                        <option value={order.status} disabled>{order.status.replace("_", " ")}</option>
                      ) : null}
                      <option value="new">New</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="processing">Processing</option>
                      <option value="packed">Packed</option>
                      <option value="ready">Ready</option>
                      <option value="sent">Sent</option>
                      <option value="shipped">Shipped</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <button className="h-9 cursor-pointer bg-[#1F2A44] px-3 text-[10px] uppercase tracking-[0.16em] text-white">OK</button>
                  </form>
                </td>
                <td className="px-4 py-4 text-xs text-[#6D665B]">{new Date(order.created_at).toLocaleString("sr-RS")}</td>
              </tr>
            ))}
            {!orders.length ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-[#6D665B]">Nema porudzbina.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}

function EmptyNotice({ text }: { text: string }) {
  return <div className="mt-8 border border-[#D7C9B7] bg-[#FDFCF8] p-5 text-sm text-[#6D665B]">{text}</div>;
}
