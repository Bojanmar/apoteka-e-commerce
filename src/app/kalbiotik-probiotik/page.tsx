import Image from "next/image";
import {
  HeartPulse,
  Leaf,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { getCatalogCategorySummaries } from "@/lib/catalog";

const productImage = "/kalbiotik.jpg";

const benefits = [
  {
    icon: HeartPulse,
    title: "Podrska digestivnom traktu",
    text: "Kalbiotik SB je dijetetski suplement namenjen podrsci digestivnom traktu, uz jasno istaknutu probiotsku kulturu i inulin.",
  },
  {
    icon: Leaf,
    title: "Probiotik + prebiotik",
    text: "Inulin je prebiotik, odnosno hrana za korisne bakterije. Zato se proizvod lako objasnjava kao sinbiotska opcija.",
  },
  {
    icon: ShieldCheck,
    title: "Jednostavan izbor",
    text: "Pakovanje od 10 kapsula i deklarisanih 6 milijardi CFU po kapsuli kupcu daju jasan okvir za poredjenje.",
  },
];

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Kalbiotik SB probiotik",
  description:
    "Kalbiotik SB probiotik: sinbiotska ravnoteza, 6 milijardi CFU po kapsuli, inulin i podrska digestivnom traktu.",
  alternates: {
    canonical: "/kalbiotik-probiotik",
  },
};

export default async function KalbiotikProbiotikPage() {
  const catalogCategories = await getCatalogCategorySummaries();

  return (
    <PageShell catalogCategories={catalogCategories}>
      <section className="overflow-hidden bg-[#F7F9F3]">
        <div className="relative px-4 py-12 md:px-6 md:py-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(111,143,114,0.16),transparent_34%),linear-gradient(180deg,#FDFCF8_0%,#EEF5EA_52%,#DDEAF1_100%)]" />
          <div className="absolute left-0 top-20 h-px w-full bg-[#6F8F72]/25" />

          <div className="relative mx-auto flex max-w-[1480px] flex-col items-center text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6F8F72]">Kalitea preporuka</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-light tracking-[-0.055em] text-[#1F2A44] md:text-7xl">
              Kalbiotik SB
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#5F5A52] md:text-lg md:leading-8">
              Sinbiotska ravnoteza u jasnom probiotskom izboru: 6 milijardi CFU po kapsuli, inulin i podrska
              digestivnom traktu.
            </p>

            <div className="relative mt-9 w-full max-w-[760px]">
              <div className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DDEAF1]/55 blur-3xl" />
              <div className="relative mx-auto aspect-[1.85/1] w-full max-w-[720px]">
                <Image
                  src={productImage}
                  alt="Kalbiotik SB probiotik"
                  fill
                  priority
                  sizes="(min-width: 1024px) 720px, 92vw"
                  className="object-contain mix-blend-multiply drop-shadow-[0_26px_48px_rgba(31,42,68,0.14)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FDFCF8] px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto grid max-w-[1480px] gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B8892F]">Zasto se koristi</p>
            <h2 className="mt-4 text-4xl font-light tracking-[-0.05em] text-[#1F2A44] md:text-6xl">
              Za trenutke kada stomaku treba urednija rutina.
            </h2>
          </div>
          <p className="max-w-3xl text-base leading-8 text-[#5F5A52]">
            Kalbiotik SB kombinuje probiotsku kulturu i inulin. Stranica je pisana jednostavno, da kupac odmah razume
            sta proizvod jeste, kada se najcesce trazi i kada treba potraziti farmaceutski savet.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-[1480px] gap-4 md:grid-cols-3">
          {benefits.map((benefit) => (
            <BenefitCard key={benefit.title} {...benefit} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}

function BenefitCard({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <article className="min-h-[250px] border border-[#ECE6DD] bg-[#FBF8F4] p-6 md:p-7">
      <Icon className="h-6 w-6 text-[#6F8F72]" />
      <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em] text-[#1F2A44]">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-[#5F5A52]">{text}</p>
    </article>
  );
}
