import Link from "next/link";
import { updateOrderStatus } from "@/app/admin/actions";
import { AdminShell } from "@/components/admin-shell";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

const ORDER_STATUSES = [
  "new",
  "payment_pending",
  "paid",
  "payment_failed",
  "confirmed",
  "processing",
  "packed",
  "ready",
  "sent",
  "shipped",
  "completed",
  "cancelled",
] as const;

const STATUS_LABELS: Record<string, string> = {
  new: "Nova",
  payment_pending: "Čeka plaćanje",
  paid: "Plaćena",
  payment_failed: "Plaćanje neuspešno",
  confirmed: "Potvrđena",
  processing: "U obradi",
  packed: "Spakovana",
  ready: "Spremna",
  sent: "Poslata",
  shipped: "U dostavi",
  completed: "Završena",
  cancelled: "Otkazana",
};

type OrdersSearchParams = Promise<{
  q?: string;
  status?: string;
  payment?: string;
}>;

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
  marketing_consent: boolean | null;
  created_at: string;
};

type PaymentRow = {
  order_id: string;
  payment_type: string | null;
  transaction_id: string | null;
  authorization_number: string | null;
  result: string;
  transaction_date: string | null;
  masked_pan: string | null;
  card_brand: string | null;
};

type OrderStats = {
  total: number;
  paid: number;
  pending: number;
  unpaid: number;
};

function cleanSearch(value: string | undefined) {
  return (value ?? "").trim().replace(/[(),.%]/g, " ").replace(/\s+/g, " ").slice(0, 80);
}

function makeOrdersHref(filters: { q: string; status: string; payment: string }) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.status !== "all") params.set("status", filters.status);
  if (filters.payment !== "all") params.set("payment", filters.payment);
  const suffix = params.toString();
  return suffix ? `/admin/orders?${suffix}` : "/admin/orders";
}

async function getOrders(filters: { q: string; status: string; payment: string }) {
  const supabase = getSupabaseAdmin();
  const empty = {
    orders: [] as OrderRow[],
    payments: new Map<string, PaymentRow>(),
    stats: { total: 0, paid: 0, pending: 0, unpaid: 0 } satisfies OrderStats,
  };
  if (!supabase) return empty;

  let ordersQuery = supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(100);
  if (filters.q) {
    const search = `%${filters.q}%`;
    ordersQuery = ordersQuery.or(`customer_name.ilike.${search},phone.ilike.${search},email.ilike.${search},city.ilike.${search}`);
  }
  if (filters.status === "unpaid") ordersQuery = ordersQuery.neq("status", "paid");
  else if (filters.status !== "all") ordersQuery = ordersQuery.eq("status", filters.status);
  if (filters.payment !== "all") ordersQuery = ordersQuery.eq("payment_method", filters.payment);

  const [
    { data: orders, error: ordersError },
    { data: payments, error: paymentsError },
    { count: total },
    { count: paid },
    { count: pending },
    { count: unpaid },
  ] = await Promise.all([
    ordersQuery,
    supabase
      .from("payment_transactions")
      .select("order_id, payment_type, transaction_id, authorization_number, result, transaction_date, masked_pan, card_brand"),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }).eq("status", "paid"),
    supabase.from("orders").select("*", { count: "exact", head: true }).eq("status", "payment_pending"),
    supabase.from("orders").select("*", { count: "exact", head: true }).neq("status", "paid"),
  ]);

  if (ordersError) {
    console.error("Failed to load orders", ordersError);
    return { ...empty, stats: { total: total ?? 0, paid: paid ?? 0, pending: pending ?? 0, unpaid: unpaid ?? 0 } };
  }
  if (paymentsError) console.error("Failed to load payment transactions", paymentsError);

  return {
    orders: (orders ?? []) as OrderRow[],
    payments: new Map(((payments ?? []) as PaymentRow[]).map((payment) => [payment.order_id, payment])),
    stats: { total: total ?? 0, paid: paid ?? 0, pending: pending ?? 0, unpaid: unpaid ?? 0 },
  };
}

export default async function AdminOrdersPage({ searchParams }: { searchParams: OrdersSearchParams }) {
  const params = await searchParams;
  const filters = {
    q: cleanSearch(params.q),
    status: [...ORDER_STATUSES, "unpaid"].includes(params.status as (typeof ORDER_STATUSES)[number] | "unpaid") ? params.status! : "all",
    payment: ["kartica", "pouzecem"].includes(params.payment ?? "") ? params.payment! : "all",
  };
  const { orders, payments, stats } = await getOrders(filters);
  const currentHref = makeOrdersHref(filters);

  return (
    <AdminShell>
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6F8F72]">Orders admin</p>
        <h2 className="mt-3 text-4xl font-light tracking-[-0.05em]">Porudžbine.</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#6D665B]">
          Pregled porudžbina iz checkout toka, sa osnovnim podacima kupca, plaćanjem i statusom obrade.
        </p>
      </div>

      {!isSupabaseConfigured() ? <EmptyNotice text="Supabase nije povezan, pa nema realnih porudžbina za prikaz." /> : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <OrderStatCard label="Ukupno porudžbina" value={stats.total} href="/admin/orders" />
        <OrderStatCard label="Online plaćene" value={stats.paid} href="/admin/orders?status=paid" tone="success" />
        <OrderStatCard label="Nisu plaćene" value={stats.unpaid} href="/admin/orders?status=unpaid" tone="danger" />
        <OrderStatCard label="Čekaju online plaćanje" value={stats.pending} href="/admin/orders?status=payment_pending" tone="warning" />
      </div>

      <div className="mt-6 border border-[#ECE6DD] bg-[#FDFCF8] p-4">
        <form className="grid gap-4 lg:grid-cols-[1.5fr_0.8fr_0.8fr_auto]">
          <FilterLabel label="Pretraga">
            <input
              name="q"
              defaultValue={filters.q}
              placeholder="Kupac, telefon, email ili grad..."
              className="h-11 w-full border border-[#ECE6DD] bg-transparent px-3 text-sm normal-case tracking-normal text-[#1F2A44] outline-none focus:border-[#1F2A44]"
            />
          </FilterLabel>
          <FilterLabel label="Status">
            <select name="status" defaultValue={filters.status} className="h-11 w-full border border-[#ECE6DD] bg-transparent px-3 text-sm normal-case tracking-normal text-[#1F2A44] outline-none focus:border-[#1F2A44]">
              <option value="all">Svi statusi</option>
              <option value="unpaid">Svi koji nisu plaćeni</option>
              {ORDER_STATUSES.map((status) => <option key={status} value={status}>{STATUS_LABELS[status]}</option>)}
            </select>
          </FilterLabel>
          <FilterLabel label="Način plaćanja">
            <select name="payment" defaultValue={filters.payment} className="h-11 w-full border border-[#ECE6DD] bg-transparent px-3 text-sm normal-case tracking-normal text-[#1F2A44] outline-none focus:border-[#1F2A44]">
              <option value="all">Svi načini</option>
              <option value="kartica">Online plaćanje</option>
              <option value="pouzecem">Pouzećem</option>
            </select>
          </FilterLabel>
          <div className="flex items-end gap-2">
            <button className="h-11 bg-[#1F2A44] px-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">Filtriraj</button>
            <Link href="/admin/orders" className="grid h-11 place-items-center border border-[#ECE6DD] px-4 text-[10px] uppercase tracking-[0.16em] text-[#6D665B]">
              Reset
            </Link>
          </div>
        </form>
      </div>

      <div className="mt-4 border border-[#ECE6DD] bg-[#FDFCF8] px-4 py-3 text-xs text-[#6D665B]">
        Prikazano <strong className="text-[#1F2A44]">{orders.length}</strong> porudžbina
        {orders.length === 100 ? " (najnovijih 100 koje odgovaraju filteru)" : ""}.
      </div>

      <div className="mt-6 overflow-x-auto border border-[#ECE6DD] bg-[#FDFCF8]">
        <table className="w-full min-w-[1160px] table-fixed text-left text-sm">
          <thead className="border-b border-[#ECE6DD] text-[10px] uppercase tracking-[0.2em] text-[#6F8F72]">
            <tr>
              <th className="w-[17%] px-4 py-4">Kupac</th>
              <th className="w-[30%] px-4 py-4">Adresa</th>
              <th className="w-[16%] px-4 py-4">Plaćanje</th>
              <th className="w-[11%] px-4 py-4">Ukupno</th>
              <th className="w-[16%] px-4 py-4">Status</th>
              <th className="w-[10%] px-4 py-4">Datum</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECE6DD]">
            {orders.map((order) => (
              <tr key={order.id} className="align-top">
                <td className="px-4 py-4">
                  <p className="font-medium text-[#1F2A44]">{order.customer_name}</p>
                  <p className="mt-1 text-xs text-[#6D665B]">{order.phone}</p>
                  <p className="break-all text-xs text-[#6D665B]">{order.email}</p>
                  <p className="mt-1 text-xs text-[#6F8F72]">Marketing: {order.marketing_consent ? "Da" : "Ne"}</p>
                </td>
                <td className="px-4 py-4 text-xs text-[#6D665B]">
                  {order.address}, {order.city} {order.postal_code}
                  {order.note ? <p className="mt-1 text-[#7A746B]">Napomena: {order.note}</p> : null}
                </td>
                <td className="px-4 py-4 text-xs text-[#6D665B]">
                  <p>{order.payment_method === "kartica" ? "Online plaćanje" : "Pouzećem"}</p>
                  <p>Dostava: {order.delivery_price} RSD</p>
                  {payments.get(order.id) ? (
                    <>
                      <p className="mt-2">Metod: {payments.get(order.id)?.payment_type === "ips" ? "IPS Skeniraj" : "Kartica"}</p>
                      <p className="break-all">Transakcija: {payments.get(order.id)?.transaction_id || "-"}</p>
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
                  <form action={updateOrderStatus} className="grid w-[218px] grid-cols-[164px_46px] gap-2">
                    <input type="hidden" name="orderId" value={order.id} />
                    <input type="hidden" name="returnTo" value={currentHref} />
                    <select name="status" defaultValue={order.status} className="h-10 w-[164px] border border-[#ECE6DD] bg-transparent px-3 text-xs text-[#1F2A44] outline-none focus:border-[#1F2A44]">
                      {!ORDER_STATUSES.includes(order.status as (typeof ORDER_STATUSES)[number]) ? <option value={order.status}>{order.status}</option> : null}
                      {ORDER_STATUSES.map((status) => <option key={status} value={status}>{STATUS_LABELS[status]}</option>)}
                    </select>
                    <button className="h-10 w-[46px] cursor-pointer bg-[#1F2A44] text-[10px] uppercase tracking-[0.12em] text-white">OK</button>
                  </form>
                </td>
                <td className="px-4 py-4 text-xs text-[#6D665B]">{new Date(order.created_at).toLocaleString("sr-RS")}</td>
              </tr>
            ))}
            {!orders.length ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-[#6D665B]">Nema porudžbina koje odgovaraju filteru.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}

function OrderStatCard({
  label,
  value,
  href,
  note,
  tone = "default",
}: {
  label: string;
  value: number;
  href?: string;
  note?: string;
  tone?: "default" | "success" | "warning" | "danger";
}) {
  const toneClass = {
    default: "border-[#ECE6DD] bg-[#FDFCF8]",
    success: "border-[#6F8F72] bg-[#F6FAF2]",
    warning: "border-[#B8892F] bg-[#FFF8E8]",
    danger: "border-[#B77A70] bg-[#FFF8F6]",
  }[tone];
  const content = (
    <>
      <p className="text-[10px] uppercase tracking-[0.22em] text-[#6F8F72]">{label}</p>
      <p className="mt-3 text-3xl font-light text-[#1F2A44]">{value.toLocaleString("sr-RS")}</p>
      {note ? <p className="mt-2 text-xs text-[#6D665B]">{note}</p> : null}
    </>
  );
  return href ? <Link href={href} className={`block border p-5 transition hover:border-[#1F2A44] ${toneClass}`}>{content}</Link> : <div className={`border p-5 ${toneClass}`}>{content}</div>;
}

function FilterLabel({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="grid gap-2 text-[10px] uppercase tracking-[0.2em] text-[#6F8F72]">{label}{children}</label>;
}

function EmptyNotice({ text }: { text: string }) {
  return <div className="mt-8 border border-[#D7C9B7] bg-[#FDFCF8] p-5 text-sm text-[#6D665B]">{text}</div>;
}
