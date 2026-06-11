import Image from "next/image";
import {
  HeartPulse,
  Leaf,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { KalbiotikOfferSelector } from "@/components/kalbiotik-offer-selector";
import { getCatalogCategorySummaries } from "@/lib/catalog";
import { KALBIOTIK_PRODUCT_ID } from "@/lib/kalbiotik";

const productImage = "/kalbiotik-box.png";
const kalbiotikProduct = {
  id: KALBIOTIK_PRODUCT_ID,
  slug: "kalbiotik-sb-10-caps",
  name: "Kalbiotik SB 10 kapsula",
  brand: "Kalbiotik SB",
  category: "KALBIOTIK SB",
  price: 590,
  available: true,
  image: productImage,
};

const tickerItems = [
  "6 milijardi CFU po kapsuli",
  "Inulin kao prebiotik",
  "Za decu 3+ i odrasle",
  "Podrska digestivnom traktu",
  "Sinbiotska ravnoteza",
  "10 kapsula",
];

const benefits = [
  {
    icon: HeartPulse,
    title: "Podrska digestivnom traktu",
    text: "Kalbiotik SB je dijetetski suplement namenjen podrsci digestivnom traktu, uz jasno istaknutu probiotsku kulturu i inulin.",
  },
  {
    icon: Leaf,
    title: "Probiotik + prebiotik",
    text: "Inulin je prebiotik, odnosno hrana za korisne bakterije. Zato se proizvod lako objašnjava kao sinbiotska opcija.",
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
      <style>{`
        @keyframes kalbiotik-marquee {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }

        .kalbiotik-marquee-track {
          animation: kalbiotik-marquee 28s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .kalbiotik-marquee-track {
            animation: none;
          }
        }
      `}</style>

      <section className="overflow-hidden bg-[#F7F9F3]">
        <div className="relative px-4 pb-7 pt-8 md:px-6 md:pb-8 md:pt-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(111,143,114,0.16),transparent_34%),radial-gradient(ellipse_at_50%_72%,rgba(221,234,241,0.96),transparent_48%),linear-gradient(180deg,#FDFCF8_0%,#EEF5EA_52%,#DDEAF1_100%)]" />
          <div className="absolute left-0 top-14 h-px w-full bg-[#6F8F72]/25" />

          <div className="relative mx-auto flex max-w-[1480px] flex-col items-center text-center">
            <p className="absolute left-1/2 top-0 -translate-x-1/2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6F8F72] md:text-[11px]">Kalitea plus preporuka</p>
            <h1 className="mt-6 max-w-4xl text-4xl font-light tracking-[-0.045em] text-[#1F2A44] md:mt-7 md:text-5xl">
              Kalbiotik SB
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5F5A52] md:text-base md:leading-7">
              Sinbiotska ravnoteza u jasnom probiotskom izboru: 6 milijardi CFU po kapsuli, inulin i podrska
              digestivnom traktu.
            </p>

            <div className="relative mt-5 w-full max-w-[500px] md:mt-6">
              <div className="absolute left-1/2 top-1/2 h-[88%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(253,252,248,0.92)_0%,rgba(221,234,241,0.72)_50%,rgba(111,143,114,0)_74%)] blur-2xl" />
              <div className="absolute bottom-4 left-1/2 h-8 w-[54%] -translate-x-1/2 rounded-full bg-[#1F2A44]/14 blur-3xl" />
              <div className="relative mx-auto aspect-[1.54/1] w-full max-w-[440px] md:max-w-[460px]">
                <Image
                  src={productImage}
                  alt="Kalbiotik SB probiotik"
                  fill
                  priority
                  sizes="(min-width: 1024px) 460px, 84vw"
                  className="object-contain drop-shadow-[0_0_1px_rgba(31,42,68,0.32)] drop-shadow-[0_18px_34px_rgba(31,42,68,0.2)]"
                />
              </div>
            </div>
          </div>
        </div>

        <Marquee />
      </section>

      <section className="bg-[#FDFCF8] px-4 py-10 md:px-6 md:py-12">
        <div className="mx-auto max-w-[1280px]">
          <KalbiotikOfferSelector product={kalbiotikProduct} />

          <div className="mt-12 border-t border-[#E7DED1] pt-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B8892F]">Zasto se koristi</p>
            <div className="mt-4 grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
              <div>
                <h2 className="text-4xl font-light tracking-[-0.05em] text-[#1F2A44] md:text-5xl">
                  Za trenutke kada stomaku treba urednija rutina.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-[#5F5A52]">
                  Kalbiotik SB kombinuje probiotsku kulturu i inulin. Stranica je pisana jednostavno, da kupac odmah razume
                  šta proizvod jeste, kada se najčešće traži i kada treba potražiti farmaceutski savet.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {benefits.map((benefit) => (
                  <BenefitPoint key={benefit.title} {...benefit} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Marquee() {
  const repeated = [...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <div className="relative overflow-hidden border-y border-[#D7C9B7] bg-[#FDFCF8]/95 py-3">
      <div className="kalbiotik-marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {repeated.map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center gap-8 text-sm font-medium text-[#1F2A44] md:text-base">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6F8F72]" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BenefitPoint({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <article className="border border-[#E7DED1] bg-[#FBF8F4] p-5">
      <span className="grid h-9 w-9 place-items-center border border-[#D8D1C6] bg-[#FDFCF8]">
        <Icon className="h-4.5 w-4.5 text-[#6F8F72]" />
      </span>
      <h3 className="mt-4 text-lg font-medium tracking-[-0.03em] text-[#1F2A44]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#5F5A52]">{text}</p>
    </article>
  );
}
