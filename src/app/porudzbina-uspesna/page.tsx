import Link from "next/link";
import { CheckCircle2, Mail, PackageCheck } from "lucide-react";
import { ClearCartOnMount } from "@/components/clear-cart-on-mount";
import { PageShell } from "@/components/page-shell";
import { getDeliveryDays } from "@/lib/order-settings";

export const metadata = {
  title: "Porudzbina uspesna | Kalitea plus",
  description: "Potvrda uspesno kreirane porudzbine.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const params = await searchParams;
  const orderCode = params.order ? params.order.slice(0, 8).toUpperCase() : null;

  return (
    <PageShell>
      <ClearCartOnMount />
      <section className="bg-[#FBF8F4] px-4 py-10 md:px-6 md:py-14">
        <div className="mx-auto max-w-3xl border border-[#ECE6DD] bg-[#FDFCF8] p-6 shadow-[0_18px_52px_rgba(76,61,43,0.06)] md:p-10">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#D7C9B7] bg-[#F8F3EA] text-[#6F8F72]">
              <CheckCircle2 className="h-6 w-6" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6F8F72]">Porudzbina primljena</p>
              <h1 className="mt-3 text-4xl font-light tracking-[-0.05em] text-[#1F2A44]">Hvala na porudzbini.</h1>
              <p className="mt-4 text-sm leading-7 text-[#6D665B]">
                Porudžbina je uspešno evidentirana. Potvrdu šaljemo na email adresu koju ste uneli prilikom poručivanja.
              </p>
              {orderCode ? <p className="mt-4 text-sm text-[#1F2A44]">Broj porudzbine: <strong>#{orderCode}</strong></p> : null}
            </div>
          </div>

          <div className="mt-8 grid gap-3 md:grid-cols-2">
            <Info icon={PackageCheck} title="Obrada porudzbine" text={`Ocekivano vreme dostave je ${getDeliveryDays()}.`} />
            <Info icon={Mail} title="Email potvrda" text="Apoteka dobija kopiju porudzbine sa stavkama i podacima za kontakt." />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/proizvodi"
              className="inline-flex h-12 items-center justify-center bg-[#1F2A44] px-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-[#24324A]"
            >
              Nastavi kupovinu
            </Link>
            <Link
              href="/kontakt"
              className="inline-flex h-12 items-center justify-center border border-[#D7C9B7] px-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1F2A44] transition hover:bg-[#EEF1E8]"
            >
              Kontakt
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Info({ icon: Icon, title, text }: { icon: typeof PackageCheck; title: string; text: string }) {
  return (
    <div className="border border-[#ECE6DD] bg-[#FBF8F4] p-4">
      <Icon className="h-5 w-5 text-[#B8892F]" />
      <h2 className="mt-3 font-medium text-[#1F2A44]">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-[#6D665B]">{text}</p>
    </div>
  );
}
