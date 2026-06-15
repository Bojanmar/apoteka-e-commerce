import Link from "next/link";
import { CheckCircle2, Clock3, ShieldCheck, XCircle } from "lucide-react";
import { ClearCartOnMount } from "@/components/clear-cart-on-mount";
import { PageShell } from "@/components/page-shell";
import { getMerchantInfo } from "@/lib/merchant-info";
import { getPaymentTransaction, getPublicOrderWithItems } from "@/lib/orders";

const formatter = new Intl.NumberFormat("sr-RS", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export async function PaymentResultPage({
  orderId,
  token,
  requestedOutcome,
}: {
  orderId?: string;
  token?: string;
  requestedOutcome: "success" | "failed" | "cancelled";
}) {
  const data = orderId ? await getPublicOrderWithItems(orderId, token) : null;
  const transaction = data && orderId ? await getPaymentTransaction(orderId) : null;
  const isIps = transaction?.payment_type === "ips";
  const merchant = getMerchantInfo();
  const isPaid = data?.order.status === "paid";
  const isFailed = data?.order.status === "payment_failed";
  const isPending = Boolean(data && !isPaid && !isFailed);

  const title = !data
    ? "Porudžbina nije pronađena."
    : isPaid
      ? "Plaćanje je uspešno."
      : isFailed
        ? "Plaćanje nije uspešno."
        : requestedOutcome === "cancelled"
          ? "Plaćanje je otkazano."
          : "Čekamo potvrdu plaćanja.";
  const description = !data
    ? "Link za pregled rezultata nije važeći ili je nepotpun."
    : isPaid
      ? isIps
        ? "IPS plaćanje je uspešno izvršeno. Potvrda plaćanja je poslata na email."
        : "Transakcija je uspešna. Račun vaše platne kartice je zadužen. Potvrda plaćanja je poslata na email."
      : isFailed
        ? "Transakcija je neuspešna. Račun vaše platne kartice nije zadužen. Možete ponovo pokušati plaćanje."
        : requestedOutcome === "cancelled"
          ? "Napustili ste proces pre završetka plaćanja."
          : "Payspot jos nije dostavio konacnu potvrdu. Osvezite stranicu za nekoliko trenutaka.";
  const Icon = isPaid ? CheckCircle2 : isPending ? Clock3 : XCircle;

  return (
    <PageShell>
      {isPaid ? <ClearCartOnMount /> : null}
      <section className="bg-[#FBF8F4] px-4 py-10 md:px-6 md:py-14">
        <div className="mx-auto max-w-3xl border border-[#ECE6DD] bg-[#FDFCF8] p-6 shadow-[0_18px_52px_rgba(76,61,43,0.06)] md:p-10">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#D7C9B7] bg-[#F8F3EA] text-[#6F8F72]">
              <Icon className="h-6 w-6" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6F8F72]">Online plaćanje</p>
              <h1 className="mt-3 text-4xl font-light tracking-[-0.05em] text-[#1F2A44]">{title}</h1>
              <p className="mt-4 text-sm leading-7 text-[#6D665B]">{description}</p>
              {data ? (
                <p className="mt-4 text-sm text-[#1F2A44]">
                  Broj porudžbine: <strong>{data.order.id}</strong>
                </p>
              ) : null}
            </div>
          </div>

          {isPaid && data ? (
            <div className="mt-8 grid gap-6">
              <div className="border border-[#ECE6DD] bg-[#FBF8F4] p-5 text-sm leading-7 text-[#586173]">
                <p><strong className="text-[#1F2A44]">Kupac:</strong> {data.emailOrder.customerName}, {data.emailOrder.email}</p>
                <p><strong className="text-[#1F2A44]">Dostava:</strong> {data.emailOrder.address}, {data.emailOrder.city} {data.emailOrder.postalCode}</p>
                <p><strong className="text-[#1F2A44]">ID transakcije:</strong> {transaction?.transaction_id || "-"}</p>
                <p><strong className="text-[#1F2A44]">Autorizacioni broj:</strong> {transaction?.authorization_number || "-"}</p>
                <p><strong className="text-[#1F2A44]">Vreme transakcije:</strong> {transaction?.transaction_date || "-"}</p>
                <p><strong className="text-[#1F2A44]">Status:</strong> {transaction?.result || "000"}</p>
                {transaction?.masked_pan || transaction?.card_brand ? (
                  <p><strong className="text-[#1F2A44]">Kartica:</strong> {[transaction.card_brand, transaction.masked_pan].filter(Boolean).join(", ")}</p>
                ) : null}
                <p><strong className="text-[#1F2A44]">Trgovac:</strong> {merchant.legalName}</p>
                <p><strong className="text-[#1F2A44]">PIB:</strong> {merchant.pib}</p>
                <p><strong className="text-[#1F2A44]">Adresa trgovca:</strong> {merchant.address}</p>
              </div>

              <div className="overflow-hidden border border-[#ECE6DD]">
                {data.emailOrder.items.map((item) => (
                  <div key={`${item.sku}-${item.name}`} className="flex justify-between gap-4 border-b border-[#ECE6DD] px-4 py-3 text-sm last:border-b-0">
                    <span className="text-[#586173]">{item.name} x {formatter.format(item.quantity)}</span>
                    <strong className="whitespace-nowrap text-[#1F2A44]">{formatter.format(item.price * item.quantity)} RSD</strong>
                  </div>
                ))}
                <div className="flex justify-between gap-4 bg-[#FBF8F4] px-4 py-4 text-sm">
                  <span>Ukupno, PDV ukljucen</span>
                  <strong className="text-[#1F2A44]">{formatter.format(data.emailOrder.total)} RSD</strong>
                </div>
              </div>
            </div>
          ) : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {isPending && orderId && token ? (
              <Link href={`/placanje/rezultat?order=${orderId}&token=${encodeURIComponent(token)}`} className="inline-flex h-12 items-center justify-center bg-[#1F2A44] px-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                Proveri status
              </Link>
            ) : null}
            {isFailed || requestedOutcome === "cancelled" ? (
              <Link href="/placanje" className="inline-flex h-12 items-center justify-center bg-[#1F2A44] px-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                Nova transakcija
              </Link>
            ) : null}
            <Link href="/proizvodi" className="inline-flex h-12 items-center justify-center border border-[#D7C9B7] px-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1F2A44]">
              Nastavi kupovinu
            </Link>
          </div>

          <p className="mt-7 flex items-start gap-2 text-xs leading-6 text-[#7A746B]">
            <ShieldCheck className="mt-1 h-4 w-4 shrink-0" />
            Kartični podaci unose se na zaštićenoj stranici banke i nisu dostupni našem sistemu. IPS se potvrđuje u aplikaciji mobilnog bankarstva.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
