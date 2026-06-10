import Link from "next/link";
import { ArrowRight, Search, Stethoscope } from "lucide-react";
import { PageShell } from "@/components/page-shell";

export default function NotFound() {
  return (
    <PageShell>
      <section className="bg-[#FBF8F4] px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto grid max-w-[1180px] gap-10 border-y border-[#D7C9B7] py-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:py-20">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6F8F72]">Stranica nije pronađena</p>
            <p className="mt-5 text-[7rem] font-light leading-none tracking-[-0.08em] text-[#D7C9B7] md:text-[10rem]">404</p>
          </div>
          <div>
            <h1 className="max-w-2xl text-4xl font-light tracking-[-0.05em] text-[#1F2A44] md:text-6xl">
              Hajde da pronađemo ono što vam je potrebno.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-[#6D665B]">
              Adresa možda više nije aktivna. Nastavite ka proizvodima ili nam pošaljite pitanje za savet farmaceuta.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/proizvodi" className="inline-flex h-12 items-center justify-center gap-3 rounded-[6px] bg-[#1F2A44] px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#24324A]">
                <Search className="h-4 w-4" />
                Pretraži proizvode
              </Link>
              <Link href="/kontakt" className="inline-flex h-12 items-center justify-center gap-3 rounded-[6px] border border-[#D7C9B7] px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1F2A44] transition hover:border-[#6F8F72] hover:bg-[#F5F7F0]">
                <Stethoscope className="h-4 w-4 text-[#6F8F72]" />
                Pitaj farmaceuta
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
