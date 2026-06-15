import Image from "next/image";
import {
  Leaf,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ComponentType, ReactNode, SVGProps } from "react";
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
  "Podrška digestivnom traktu",
  "Sinbiotska ravnoteža",
  "10 kapsula",
];

const benefits = [
  {
    icon: DigestiveTractIcon,
    title: "Podrška digestivnom traktu",
  },
  {
    icon: Leaf,
    title: "Probiotik + prebiotik",
  },
  {
    icon: ShieldCheck,
    title: "Jednostavan izbor",
  },
];

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Kalbiotik SB probiotik",
  description:
    "Kalbiotik SB probiotik: sinbiotska ravnoteža, 6 milijardi CFU po kapsuli, inulin i podrška digestivnom traktu.",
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
              Sinbiotska ravnoteža u jasnom probiotskom izboru: 6 milijardi CFU po kapsuli, inulin i podrška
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
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B8892F]">Zašto se koristi</p>
            <div className="mt-4 grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
              <div>
                <h2 className="text-4xl font-light tracking-[-0.05em] text-[#1F2A44] md:text-5xl">
                  Za trenutke kada stomaku treba urednija rutina.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-[#5F5A52]">
                  Kalbiotik SB se koristi kao dodatak ishrani za podršku ravnoteži crevne flore, naročito kod nadutosti,
                  promena u varenju ili tokom i nakon antibiotske terapije. Preporučuje se upotreba prema uputstvu sa
                  pakovanja ili po savetu farmaceuta. Pogodan je za odrasle i decu stariju od 3 godine.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {benefits.map((benefit) => (
                  <BenefitPoint key={benefit.title} {...benefit} />
                ))}
              </div>
            </div>
          </div>

          <details className="group mt-12 border-t border-[#E7DED1]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-[#1F2A44] [&::-webkit-details-marker]:hidden">
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B8892F]">Opis proizvoda</span>
              <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6F8F72]">
                <span className="group-open:hidden">Prikaži tekst</span>
                <span className="hidden group-open:inline">Sakrij tekst</span>
                <span className="relative h-4 w-4">
                  <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-current" />
                  <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current transition group-open:rotate-90 group-open:opacity-0" />
                </span>
              </span>
            </summary>
            <div className="grid gap-8 pb-10 text-sm leading-7 text-[#5F5A52] lg:grid-cols-2">
              <div className="space-y-5">
                <ProductDetail label="Namena proizvoda">
                  Dodatak ishrani na bazi korisnih bakterijskih kultura i inulina.
                </ProductDetail>
                <ProductDetail label="Način primene">
                  Odrasli i deca starija od 3 godine: popiti 1 kapsulu dnevno, uz obrok ili nakon obroka, sa dovoljno
                  tečnosti sobne temperature. Ukoliko se proizvod koristi uz terapiju oralnim antibioticima, kapsulu
                  treba uzeti najmanje 2 do 3 sata pre ili posle primene antibiotika, kako bi se očuvala vitalnost
                  probiotskih sojeva. Kod teškoća prilikom gutanja, kapsula se može otvoriti i sadržaj promešati sa malo
                  vode i popiti.
                </ProductDetail>
                <ProductDetail label="Upozorenja">
                  Preporučena dnevna doza se ne sme prekoračiti. Proizvod nije namenjen osobama preosetljivim na neki od
                  sastojaka proizvoda.
                </ProductDetail>
              </div>
              <div className="space-y-5">
                <ProductDetail label="Napomene">
                  Dodaci ishrani se ne mogu koristiti kao zamena za raznovrsnu i uravnoteženu ishranu i zdrav način
                  života. Čuvati van domašaja dece.
                </ProductDetail>
                <ProductDetail label="Neto količina">5,4 g (10 kapsula).</ProductDetail>
                <ProductDetail label="Način čuvanja">
                  Čuvati u originalnom pakovanju, zaštićeno od svetlosti i vlage, na temperaturi do 25°C.
                </ProductDetail>
              </div>
            </div>
          </details>

          <details className="group border-t border-[#E7DED1]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-[#1F2A44] [&::-webkit-details-marker]:hidden">
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B8892F]">Службена евиденција</span>
              <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6F8F72]">
                <span className="group-open:hidden">Прикажи текст</span>
                <span className="hidden group-open:inline">Сакриј текст</span>
                <span className="relative h-4 w-4">
                  <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-current" />
                  <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current transition group-open:rotate-90 group-open:opacity-0" />
                </span>
              </span>
            </summary>
            <div className="max-w-5xl space-y-4 pb-10 text-sm leading-7 text-[#5F5A52]">
              <p>
                Потврђује се да је додатак исхрани Kalbiotik SB на основу чл. 18, 21. и 22. Правилника о додацима исхрани
                (дијететски суплементи) („Сл. гл. РС“, бр. 45/2022, 20/2023, 73/2024) уписан у базу података коју води
                Министарство здравља.
              </p>
              <p>
                <strong className="font-semibold text-[#1F2A44]">Уверење:</strong><br />
                Број: 000573347 2026<br />
                11900 008 001 530 026<br />
                Датум: 02.03.2026. године
              </p>
              <p>
                Саставни део службене евиденције су стручно мишљење и категоризација за додатак исхрани Kalbiotik SB
                (број: 16-2026 од 15.01.2026. године, Фармацеутски факултет Нови Сад Универзитета Привредна академија у
                Новом Саду) и стручно мишљење о здравственој исправности (број: N-137 од 10.02.2026. године, Институт за
                јавно здравље Ниш).
              </p>
            </div>
          </details>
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

type BenefitIcon = LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;

function BenefitPoint({ icon: Icon, title }: { icon: BenefitIcon; title: string }) {
  return (
    <article className="border border-[#E7DED1] bg-[#FBF8F4] p-5">
      <span className="grid h-9 w-9 place-items-center border border-[#D8D1C6] bg-[#FDFCF8]">
        <Icon className="h-4.5 w-4.5 text-[#6F8F72]" />
      </span>
      <h3 className="mt-4 text-lg font-medium tracking-[-0.03em] text-[#1F2A44]">{title}</h3>
    </article>
  );
}

function ProductDetail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p>
      <strong className="font-semibold text-[#1F2A44]">{label}:</strong> {children}
    </p>
  );
}

function DigestiveTractIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9 3v4.5A3.5 3.5 0 0 0 12.5 11H15a3 3 0 0 1 0 6h-1" />
      <path d="M15 3v3a2 2 0 0 1-2 2h-1" />
      <path d="M9 14h5a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h2" />
      <path d="M9 11H7a3 3 0 0 0 0 6h2" />
    </svg>
  );
}
