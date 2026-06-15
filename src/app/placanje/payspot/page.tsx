import Image from "next/image";
import { redirect } from "next/navigation";
import { PayspotAutoSubmit } from "@/components/payspot-auto-submit";
import { PaymentBrandLogos } from "@/components/payment-brand-logos";
import { PageShell } from "@/components/page-shell";
import { getPublicOrderWithItems } from "@/lib/orders";
import { getPayspotSubmitFields, isPayspotConfigured } from "@/lib/payspot";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Preusmeravanje na sigurno plaćanje",
  robots: { index: false, follow: false },
};

export default async function PayspotSubmitPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; token?: string }>;
}) {
  const { order: orderId, token } = await searchParams;
  if (!orderId || !token) redirect("/placanje");

  const data = await getPublicOrderWithItems(orderId, token);
  if (!data || data.order.payment_method !== "kartica" || !data.order.payspot_order_id) redirect("/placanje");
  const resultQuery = `order=${orderId}&token=${encodeURIComponent(token)}`;
  if (data.order.status === "paid") redirect(`/placanje/uspesno?${resultQuery}`);
  if (!isPayspotConfigured()) redirect(`/placanje/neuspesno?${resultQuery}&reason=configuration`);

  const submit = getPayspotSubmitFields({
    id: data.emailOrder.id,
    payspotOrderId: data.order.payspot_order_id,
    total: data.emailOrder.total,
    email: data.emailOrder.email ?? "",
    accessToken: token,
  });

  return (
    <PageShell>
      <section className="bg-[#FBF8F4] px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-xl border border-[#ECE6DD] bg-[#FDFCF8] p-7 text-center shadow-[0_18px_52px_rgba(76,61,43,0.06)] md:p-10">
          <Image
            src="/payments/payspot-logo.svg"
            alt="Payspot"
            width={1205}
            height={448}
            className="mx-auto h-12 w-auto"
          />
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6F8F72]">Sigurno plaćanje</p>
          <h1 className="mt-4 text-3xl font-light tracking-[-0.05em] text-[#1F2A44]">Preusmeravamo vas na sigurno plaćanje.</h1>
          <p className="mt-4 text-sm leading-7 text-[#6D665B]">
            Izaberite karticu, IPS Skeniraj ili dostupni digitalni novčanik. Kartično plaćanje završava se na zaštićenoj stranici banke, a IPS u aplikaciji mobilnog bankarstva.
          </p>
          <PaymentBrandLogos showSecurity className="mt-6 justify-center" />

          <form method="post" action={submit.action} className="mt-7">
            {Object.entries(submit.fields).map(([name, value]) => (
              <input key={name} type="hidden" name={name} value={value} />
            ))}
            <button
              id="payspot-submit"
              type="submit"
              className="inline-flex h-12 w-full cursor-pointer items-center justify-center bg-[#1F2A44] px-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white"
            >
              Nastavi na plaćanje
            </button>
            <PayspotAutoSubmit formId="payspot-submit" />
          </form>
        </div>
      </section>
    </PageShell>
  );
}
