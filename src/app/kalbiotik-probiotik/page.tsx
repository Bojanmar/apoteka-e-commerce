import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  Leaf,
  PackageCheck,
  Pill,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { PageShell } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { getCatalogProducts } from "@/lib/catalog";

const formatter = new Intl.NumberFormat("sr-RS");
const productImage = "/kalbiotik.jpg";

const formulaHighlights = [
  {
    icon: Pill,
    title: "6 milijardi CFU",
    text: "Jasno istaknuta kolicina kultura po kapsuli, prema deklaraciji na pakovanju.",
  },
  {
    icon: Leaf,
    title: "Sinbiotska ravnoteza",
    text: "Kombinacija probiotske kulture i inulina kao prebiotika u jednoj kapsuli.",
  },
  {
    icon: ShieldCheck,
    title: "Za decu 3+ i odrasle",
    text: "Format koji se lako objasnjava kupcu uz savet farmaceuta i proveru potreba.",
  },
  {
    icon: PackageCheck,
    title: "10 kapsula",
    text: "Prakticno pakovanje za kraci rezim upotrebe ili putnu apoteku.",
  },
];

const usageMoments = [
  "Kada kupac zeli jednostavan izbor probiotika bez dugog pretrazivanja kataloga.",
  "U periodima promene rutine, ishrane ili putovanja, uz oprezan farmaceutski savet.",
  "Kao izdvojen proizvod za kupce koji traze probiotik sa dodatim prebiotikom.",
];

const comparisonRows = [
  { label: "CFU po kapsuli", kalbiotik: "6 milijardi", standard: "zavisi od proizvoda" },
  { label: "Prebiotik", kalbiotik: "Inulin", standard: "nije uvek ukljucen" },
  { label: "Namena pakovanja", kalbiotik: "kratak i jasan izbor", standard: "razliciti formati" },
  { label: "Dobna grupa", kalbiotik: "deca 3+ i odrasli", standard: "proveriti deklaraciju" },
  { label: "Apotekarska preporuka", kalbiotik: "izdvojeno na stranici", standard: "poredi se u kategoriji" },
];

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Kalbiotik SB probiotik",
  description:
    "Kalbiotik SB probiotik u online apoteci Kalitea: 6 milijardi CFU, inulin i jednostavna online porudzbina uz apotekarski savet.",
  alternates: {
    canonical: "/kalbiotik-probiotik",
  },
};

export default async function KalbiotikProbiotikPage() {
  const products = await getCatalogProducts();
  const product = products.find((item) => {
    const haystack = [item.name, item.slug, item.brand, item.category, item.description].join(" ").toLowerCase();
    return haystack.includes("kalbiotik");
  });

  return (
    <PageShell>
      <section className="bg-[#FBF8F4] px-4 py-8 md:px-6 md:py-10">
        <div className="mx-auto grid max-w-[1480px] gap-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:items-center">
          <ProductImagePanel productName={product?.name ?? "Kalbiotik SB probiotik"} />
          <div className="lg:pl-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8892F]">Kalitea preporuka</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-light tracking-[-0.04em] text-[#1F2A44] md:text-6xl">
              Kalbiotik SB probiotik
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5F5A52]">
              Probiotik iz izdvojene apotekarske preporuke za kupce koji zele brz, jasan izbor: 6 milijardi CFU po
              kapsuli, inulin kao prebiotik i jednostavna online porudzbina.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <HeroMetric label="CFU" value="6 milijardi" />
              <HeroMetric label="Formula" value="probiotik + inulin" />
              <HeroMetric label="Uzrast" value="3+ i odrasli" />
            </div>

            <ProductPurchase product={product} />
          </div>
        </div>
      </section>

      <section className="bg-[#FDFCF8] px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto max-w-[1480px]">
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6F8F72]">Sta kupac odmah razume</p>
            <h2 className="mt-3 text-3xl font-light tracking-[-0.04em] text-[#1F2A44] md:text-5xl">
              Jedan proizvod, cetiri jasna razloga za izbor.
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {formulaHighlights.map((item) => (
              <InfoItem key={item.title} icon={item.icon} title={item.title} text={item.text} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F2EA] px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto grid max-w-[1480px] gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8892F]">Poredjenje bez buke</p>
            <h2 className="mt-3 text-3xl font-light tracking-[-0.04em] text-[#1F2A44] md:text-5xl">
              Kalbiotik SB naspram tipicnog izbora iz kategorije.
            </h2>
            <p className="mt-4 text-base leading-8 text-[#5F5A52]">
              Tabela ne zamenjuje deklaraciju i savet farmaceuta. Njena uloga je da kupcu za par sekundi pokaze zasto je
              ovaj proizvod izdvojen kao preporuka.
            </p>
          </div>

          <ComparisonTable />
        </div>
      </section>

      <section className="bg-[#FBF8F4] px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto grid max-w-[1480px] gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div className="relative min-h-[360px] overflow-hidden border border-[#ECE6DD] bg-[#FDFCF8] md:min-h-[520px]">
            <Image
              src={productImage}
              alt="Kalbiotik SB pakovanje"
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-contain p-8 md:p-12"
            />
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6F8F72]">Sinbiotska formula</p>
            <h2 className="mt-3 text-3xl font-light tracking-[-0.04em] text-[#1F2A44] md:text-5xl">
              Probiotik i prebiotik u istom dnevnom izboru.
            </h2>
            <div className="mt-7 grid gap-5">
              <TextBlock
                title="Probiotska kultura"
                text="Deklaracija istice 6 milijardi CFU po kapsuli. To kupcu daje jasnu osnovu za poredjenje sa drugim proizvodima."
              />
              <TextBlock
                title="Inulin kao prebiotik"
                text="Prebiotik je hrana za korisne bakterije. Zbog toga je Kalbiotik jednostavnije predstaviti kao sinbiotsku, a ne samo probiotsku opciju."
              />
              <TextBlock
                title="Apotekarski oprez"
                text="Kod trudnica, dojilja, dece, hronicnih tegoba ili terapije lekovima, preporuka ostaje da kupac proveri izbor sa farmaceutom ili lekarom."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FDFCF8] px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto grid max-w-[1480px] gap-6 lg:grid-cols-[1fr_1fr]">
          <article className="border border-[#ECE6DD] bg-[#FBF8F4] p-6 md:p-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8892F]">Kada ga ponuditi</p>
            <h2 className="mt-3 text-3xl font-light tracking-[-0.04em] text-[#1F2A44]">Tri tipicna scenarija kupovine.</h2>
            <div className="mt-7 grid gap-4">
              {usageMoments.map((text, index) => (
                <div key={text} className="grid grid-cols-[2rem_1fr] gap-4 text-sm leading-7 text-[#5F5A52]">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-sm font-medium text-[#B8892F]">
                    {index + 1}
                  </span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="border border-[#D7C9B7] bg-[#1F2A44] p-6 text-white md:p-8">
            <Sparkles className="h-6 w-6 text-[#D6A84A]" />
            <h2 className="mt-5 text-3xl font-light tracking-[-0.04em] md:text-5xl">Spremno za porudzbinu.</h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75">
              Stranica sada radi kao fokusirana prodajna destinacija za Kalbiotik. Kada proizvod postoji u katalogu,
              dugme koristi aktuelnu cenu, lager i podatke iz baze.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {product ? (
                <AddToCartButton product={product} className="h-12 rounded-none bg-white px-6 text-[#1F2A44] hover:bg-[#EEF1E8]" />
              ) : (
                <Link
                  href="/proizvodi?search=kalbiotik"
                  className="inline-flex h-12 items-center justify-center gap-2 bg-white px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1F2A44] transition hover:bg-[#EEF1E8]"
                >
                  Proveri katalog <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              <Link
                href="/kontakt"
                className="inline-flex h-12 items-center justify-center border border-white/25 px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
              >
                Pitaj farmaceuta
              </Link>
            </div>
          </article>
        </div>
      </section>
    </PageShell>
  );
}

function ProductImagePanel({ productName }: { productName: string }) {
  return (
    <div className="relative min-h-[420px] overflow-hidden border border-[#E1E8D8] bg-[#F7FAF1] md:min-h-[560px]">
      <Image
        src={productImage}
        alt={productName}
        fill
        priority
        sizes="(min-width: 1024px) 46vw, 100vw"
        className="object-contain p-6 md:p-10"
      />
      <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-2">
        <Badge className="rounded-none bg-white text-[#1F2A44] shadow-none">Kalbiotik SB</Badge>
        <Badge className="rounded-none bg-[#B8892F] text-white shadow-none">Istaknut proizvod</Badge>
      </div>
    </div>
  );
}

function ProductPurchase({ product }: { product?: Awaited<ReturnType<typeof getCatalogProducts>>[number] }) {
  if (!product) {
    return (
      <div className="mt-8 border border-[#D7C9B7] bg-[#FDFCF8] p-5 text-sm leading-7 text-[#6D665B]">
        Kalbiotik proizvod jos nije pronadjen u katalogu. Stranica je spremna, a kupovina ce se povezati cim proizvod
        bude dodat u bazu.
      </div>
    );
  }

  return (
    <div className="mt-8 border border-[#ECE6DD] bg-[#FDFCF8] p-5 shadow-[0_18px_52px_rgba(76,61,43,0.06)]">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#6F8F72]">{product.brand}</p>
          <h2 className="mt-2 text-2xl font-light tracking-[-0.04em] text-[#1F2A44]">{product.name}</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[#6D665B]">{product.description}</p>
        </div>
        <div className="shrink-0">
          <p className="text-3xl font-light text-[#1F2A44]">{formatter.format(product.price)} RSD</p>
          {product.oldPrice ? <p className="mt-1 text-sm text-[#6D665B] line-through">{formatter.format(product.oldPrice)} RSD</p> : null}
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <AddToCartButton product={product} className="h-12 flex-1 rounded-none" label="Dodaj Kalbiotik u korpu" />
        <Link
          href={`/proizvodi/${product.slug}`}
          className="inline-flex h-12 items-center justify-center gap-2 border border-[#D7C9B7] px-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1F2A44] transition hover:bg-[#EEF1E8]"
        >
          Detalji <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

function HeroMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-[#ECE6DD] bg-[#FDFCF8] px-4 py-3">
      <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#8A8177]">{label}</p>
      <p className="mt-1 text-sm font-medium text-[#1F2A44]">{value}</p>
    </div>
  );
}

function InfoItem({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <article className="border border-[#ECE6DD] bg-[#FBF8F4] p-5">
      <Icon className="h-5 w-5 text-[#6F8F72]" />
      <h3 className="mt-4 font-medium text-[#1F2A44]">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[#6D665B]">{text}</p>
    </article>
  );
}

function ComparisonTable() {
  return (
    <div className="overflow-hidden border border-[#ECE6DD] bg-[#FDFCF8]">
      <div className="grid grid-cols-[1fr_1fr] border-b border-[#ECE6DD] md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="hidden px-4 py-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A8177] md:block">
          Kriterijum
        </div>
        <div className="bg-[#EEF1E8] px-4 py-5 text-center">
          <BadgeCheck className="mx-auto h-5 w-5 text-[#6F8F72]" />
          <p className="mt-2 font-medium text-[#1F2A44]">Kalbiotik SB</p>
        </div>
        <div className="px-4 py-5 text-center">
          <Pill className="mx-auto h-5 w-5 text-[#8A8177]" />
          <p className="mt-2 font-medium text-[#1F2A44]">Tipican izbor</p>
        </div>
      </div>
      {comparisonRows.map((row) => (
        <div key={row.label} className="grid grid-cols-[1fr_1fr] border-b border-[#ECE6DD] last:border-b-0 md:grid-cols-[1.2fr_1fr_1fr]">
          <div className="col-span-2 bg-[#FBF8F4] px-4 py-3 text-sm font-medium text-[#1F2A44] md:col-span-1 md:bg-transparent md:py-4">
            {row.label}
          </div>
          <div className="flex min-h-14 items-center gap-2 bg-[#EEF1E8] px-4 py-3 text-sm text-[#1F2A44]">
            <Check className="h-4 w-4 shrink-0 text-[#6F8F72]" />
            <span>{row.kalbiotik}</span>
          </div>
          <div className="flex min-h-14 items-center gap-2 px-4 py-3 text-sm text-[#6D665B]">
            {row.standard.includes("nije") ? <X className="h-4 w-4 shrink-0 text-[#B8892F]" /> : <span className="h-4 w-4 shrink-0" />}
            <span>{row.standard}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function TextBlock({ title, text }: { title: string; text: string }) {
  return (
    <article className="border-l border-[#D7C9B7] pl-5">
      <CheckCircle2 className="h-5 w-5 text-[#6F8F72]" />
      <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-[#1F2A44]">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-[#5F5A52]">{text}</p>
    </article>
  );
}
