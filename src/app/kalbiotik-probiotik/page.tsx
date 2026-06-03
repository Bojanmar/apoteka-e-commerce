import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  HeartPulse,
  Leaf,
  Plane,
  ShieldCheck,
  Sparkles,
  Utensils,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageShell } from "@/components/page-shell";

const productImage = "/kalbiotik.jpg";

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
    text: "Inulin je prebiotik, odnosno hrana za korisne bakterije. Zato se proizvod lako objasnjava kao sinbiotska opcija.",
  },
  {
    icon: ShieldCheck,
    title: "Jednostavan izbor",
    text: "Pakovanje od 10 kapsula i deklarisanih 6 milijardi CFU po kapsuli kupcu daju jasan okvir za poredjenje.",
  },
];

const usage = [
  {
    icon: Utensils,
    title: "Promena ishrane ili rutine",
    text: "Kada stomak reaguje na promenu dnevnog ritma, hrane ili navika, kupac cesto trazi jednostavnu probiotsku podrsku.",
  },
  {
    icon: Plane,
    title: "Putovanja i sezonske promene",
    text: "Prakticno pakovanje je pogodno za putnu apoteku i periode kada se menja ishrana, voda ili tempo dana.",
  },
  {
    icon: BadgeCheck,
    title: "Uz savet farmaceuta",
    text: "Kod dece, trudnica, dojilja, hronicnih tegoba ili terapije lekovima izbor treba proveriti sa farmaceutom ili lekarom.",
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

export default function KalbiotikProbiotikPage() {
  return (
    <PageShell>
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
        <div className="relative min-h-[620px] px-4 pt-12 md:min-h-[720px] md:px-6 md:pt-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(111,143,114,0.16),transparent_34%),linear-gradient(180deg,#FDFCF8_0%,#EEF5EA_52%,#DDEAF1_100%)]" />
          <div className="absolute left-0 top-20 h-px w-full bg-[#6F8F72]/25" />
          <div className="absolute bottom-0 left-0 h-32 w-full bg-[#FDFCF8]" />

          <div className="relative mx-auto flex max-w-[1480px] flex-col items-center text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6F8F72]">Kalitea preporuka</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-light tracking-[-0.055em] text-[#1F2A44] md:text-7xl">
              Kalbiotik SB
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#5F5A52] md:text-lg md:leading-8">
              Sinbiotska ravnoteza u jasnom probiotskom izboru: 6 milijardi CFU po kapsuli, inulin i podrska
              digestivnom traktu.
            </p>

            <div className="relative mt-10 w-full max-w-[1120px]">
              <div className="absolute left-1/2 top-1/2 h-[78%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/75 blur-3xl" />
              <div className="relative mx-auto aspect-[1.85/1] w-full max-w-[980px]">
                <Image
                  src={productImage}
                  alt="Kalbiotik SB probiotik"
                  fill
                  priority
                  sizes="(min-width: 1024px) 980px, 94vw"
                  className="object-contain drop-shadow-[0_32px_60px_rgba(31,42,68,0.16)]"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <HeroTag>6 milijardi CFU</HeroTag>
              <HeroTag>Inulin</HeroTag>
              <HeroTag>3+ i odrasli</HeroTag>
            </div>
          </div>
        </div>

        <Marquee />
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

      <section className="bg-[#EEF1E8] px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto grid max-w-[1480px] gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div className="relative min-h-[420px] overflow-hidden bg-[#FDFCF8] md:min-h-[560px]">
            <div className="absolute inset-x-0 top-0 h-24 bg-[#DDEAF1]" />
            <Image
              src={productImage}
              alt="Kalbiotik SB pakovanje"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-contain p-8 md:p-14"
            />
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6F8F72]">Kada ga kupci traze</p>
            <h2 className="mt-4 text-4xl font-light tracking-[-0.05em] text-[#1F2A44] md:text-6xl">
              Koristan kada se menja ritam dana, ishrane ili putovanja.
            </h2>
            <div className="mt-8 grid gap-4">
              {usage.map((item) => (
                <UseCase key={item.title} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FDFCF8] px-4 py-14 md:px-6 md:py-20">
        <div className="mx-auto grid max-w-[1480px] gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="bg-[#1F2A44] p-7 text-white md:p-10">
            <Sparkles className="h-6 w-6 text-[#D6A84A]" />
            <h2 className="mt-6 text-4xl font-light tracking-[-0.05em] md:text-6xl">Kratko i jasno za kupca.</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/76">
              Kalbiotik SB je izdvojena stranica za probiotik sa prebiotikom. Namenjena je brzom razumevanju proizvoda,
              nije zamena za deklaraciju ili individualni savet.
            </p>
          </div>

          <div className="border border-[#ECE6DD] bg-[#FBF8F4] p-7 md:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B8892F]">Napomena</p>
            <h2 className="mt-4 text-3xl font-light tracking-[-0.04em] text-[#1F2A44] md:text-5xl">
              Kod osetljivih grupa prvo savet.
            </h2>
            <p className="mt-5 text-base leading-8 text-[#5F5A52]">
              Za decu, trudnice, dojilje, osobe sa hronicnim bolestima ili terapijom lekovima, izbor probiotika treba
              proveriti sa farmaceutom ili lekarom.
            </p>
            <Link
              href="/kontakt"
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 bg-[#1F2A44] px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#24324A]"
            >
              Pitaj farmaceuta <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Marquee() {
  const repeated = [...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <div className="relative overflow-hidden border-y border-[#D7C9B7] bg-[#FDFCF8] py-4">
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

function HeroTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="border border-[#D7C9B7] bg-[#FDFCF8]/86 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1F2A44]">
      {children}
    </span>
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

function UseCase({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <article className="grid grid-cols-[2.75rem_1fr] gap-4 border-b border-[#D7C9B7] pb-5">
      <span className="grid h-11 w-11 place-items-center bg-[#FDFCF8] text-[#6F8F72]">
        <Icon className="h-5 w-5" />
      </span>
      <span>
        <span className="flex items-center gap-2 text-lg font-medium tracking-[-0.02em] text-[#1F2A44]">
          <CheckCircle2 className="h-4 w-4 text-[#6F8F72]" />
          {title}
        </span>
        <span className="mt-2 block text-sm leading-7 text-[#5F5A52]">{text}</span>
      </span>
    </article>
  );
}
