import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, Truck } from "lucide-react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { PageShell } from "@/components/page-shell";
import { getCatalogCategorySummaries, getCatalogProducts } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/seo";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/order-settings";
import type { Product } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Apoteka Kalitea Plus - online apoteka Srbija",
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

const formatter = new Intl.NumberFormat("sr-RS");
const formatDiscount = (discount: string) => {
  const normalized = discount.replace("-", "").trim();
  return normalized.toLowerCase().startsWith("usteda") || normalized.toLowerCase().startsWith("ušteda")
    ? normalized
    : `Ušteda ${normalized}`;
};
const saleBadgeClass = "rounded-[6px] bg-[#1F2A44] text-white";

const advicePosts = [
  { category: "Probava", title: "Probiotici: kako izabrati pravi preparat?", readTime: "5 min", image: "/images/blog-probiotici.png" },
  { category: "Suplementi", title: "Šta je cink i koja je njegova uloga?", readTime: "4 min", image: "/images/blog-cink.jpg" },
  { category: "Ishrana", title: "Koliko proteina dnevno je potrebno?", readTime: "6 min", image: "/images/blog-proteini.jpg" },
];

export default async function Home() {
  const [products, catalogCategories] = await Promise.all([getCatalogProducts(), getCatalogCategorySummaries()]);
  const catalogProducts = products.filter((product) => product.price > 0);
  const bestSellers = catalogProducts.slice(0, 4);

  return (
    <PageShell catalogCategories={catalogCategories}>
      <div className="bg-[#FBF8F4] px-3 md:px-6">
        <div className="mx-auto w-full max-w-[calc(100vw-1.5rem)] py-5 md:max-w-[1480px] md:py-6">
          <HeroSection />
          <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,2.45fr)_minmax(350px,0.8fr)] xl:items-stretch">
            <BestSellers products={bestSellers} />
            <aside className="flex min-w-0 flex-col">
              <DeliveryCard />
              <EducationSection />
            </aside>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#D7C9B7] bg-[#DDEFF4] lg:min-h-[368px] lg:bg-[radial-gradient(circle_at_85%_10%,rgba(111,143,114,0.06),transparent_42%),radial-gradient(circle_at_15%_80%,rgba(31,42,68,0.035),transparent_38%),#FBF8F4]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-24 bg-gradient-to-r from-[#FBF8F4] to-transparent lg:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-24 bg-gradient-to-l from-[#FBF8F4] to-transparent lg:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-0 hidden h-16 bg-gradient-to-t from-[#FBF8F4] to-transparent lg:block" />
      <div className="relative z-10 lg:hidden">
        <div className="relative min-h-[560px] px-5 pb-8 pt-7">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_82%_8%,rgba(255,255,255,0.62),transparent_34%),linear-gradient(135deg,#DDEFF4_0%,#F7FAF8_58%,#E8F2EA_100%)]" />
          <Link
            href="/kalbiotik-probiotik"
            className="group absolute -right-20 top-8 h-[220px] w-[390px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F2A44]/30"
            aria-label="Kalbiotik SB probiotik"
          >
            <Image
              src="/kalbiotik-box.png"
              alt="Kalbiotik SB probiotik"
              fill
              priority
              sizes="390px"
              className="object-contain object-center mix-blend-multiply drop-shadow-[0_18px_22px_rgba(31,42,68,0.16)] transition duration-200 ease-out group-hover:scale-[1.012]"
            />
          </Link>
          <div className="relative z-10 flex min-h-[560px] flex-col justify-end pb-4">
            <div className="mb-4 flex items-center gap-1.5 text-[#B8892F]" aria-label="Preporuka farmaceuta">
              {Array.from({ length: 5 }).map((_, index) => (
                <span key={index} className="text-[24px] leading-none">★</span>
              ))}
            </div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#0E6B57]">Kalitea plus preporučuje</p>
            <h1 className="mt-3 max-w-[330px] text-[43px] font-semibold uppercase leading-[0.94] text-[#1F2A44]">
              Kalbiotik SB
              <span className="block text-[#0E6B57]">sinbiotska ravnoteža</span>
            </h1>
            <p className="mt-4 max-w-[330px] text-[18px] font-medium leading-6 text-[#1F2A44]">
              6 milijardi CFU po kapsuli uz inulin za svakodnevnu podršku digestivnom traktu.
            </p>
            <Link
              href="/kalbiotik-probiotik"
              className="mt-7 inline-flex h-14 w-fit items-center justify-center rounded-full bg-[#0E6B57] px-7 text-[13px] font-semibold uppercase tracking-[0.2em] text-white shadow-[0_14px_24px_rgba(14,107,87,0.22)] transition hover:bg-[#0B5848] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F2A44]/30"
            >
              Izaberi paket
              <ArrowUpRight className="ml-3 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
      <div className="relative z-10 hidden min-w-0 h-full gap-7 py-8 md:py-9 lg:grid lg:min-h-[368px] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
        <div className="flex min-w-0 max-w-[650px] flex-col justify-center">
          <div aria-hidden="true" className="pointer-events-none absolute -left-12 top-1/2 z-0 hidden h-[320px] w-[620px] -translate-y-1/2 opacity-[0.18] mix-blend-multiply md:block">
            <Image
              src="/images/hero-target.png"
              alt=""
              fill
              priority
              sizes="620px"
              className="object-contain object-left-center [mask-image:linear-gradient(to_right,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.4)_46%,transparent_100%)]"
            />
          </div>
          <div className="relative z-10 min-w-0">
          <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#6F8F72]">
            Kalitea plus online apoteka preporučuje
          </p>
          <h1 className="mt-4 text-[26px] font-light leading-[1.08] text-[#1F2A44] md:text-[42px] md:leading-[1.1] xl:text-[48px]">
            Kalbiotik SB za dane
            <span className="block text-[#1F2A44]">kada stomaku treba rutina.</span>
          </h1>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/kalbiotik-probiotik"
              className="inline-flex h-11 items-center justify-center rounded-[6px] bg-[#1F2A44] px-5 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition duration-200 ease-out hover:bg-[#24324A] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35"
            >
              Izaberi paket
            </Link>
            <Link
              href="/kalbiotik-probiotik"
              className="inline-flex h-11 items-center justify-center rounded-[6px] border border-[#D7C9B7] px-5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1F2A44] transition duration-200 ease-out hover:border-[#6F8F72] hover:text-[#6F8F72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35"
            >
              Saznaj više
            </Link>
          </div>
          <div className="mt-5 flex max-w-[620px] flex-nowrap items-center gap-2.5 overflow-x-auto border-t border-[#D7C9B7] pb-1 pt-3 md:flex-wrap md:overflow-visible md:pb-0">
            {["6 milijardi CFU", "Inulin", "10 kapsula", "Za decu 3+ i odrasle"].map((chip) => (
              <Link key={chip} href="/kalbiotik-probiotik" className="whitespace-nowrap border-b border-[#ECE6DD] pb-0.5 text-[10.5px] font-medium text-[#6D665B] transition duration-200 ease-out hover:border-[#6F8F72] hover:text-[#1F2A44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">
                {chip}
              </Link>
            ))}
          </div>
          </div>
        </div>

        <div className="relative flex min-h-[210px] items-center justify-center overflow-hidden sm:min-h-[250px] lg:min-h-[320px]">
          <HeroPhotoScene />
        </div>
      </div>
    </section>
  );
}

function DeliveryCard() {
  return (
    <section className="relative flex items-center gap-4 border-y border-[#D7C9B7] bg-[#FDFCF8]/38 px-5 py-5 xl:min-h-[112px]">
      <div aria-hidden="true" className="absolute left-0 top-0 h-px w-20 bg-[#B8892F]" />
      <span className="grid h-10 w-10 shrink-0 place-items-center border border-[#ECE6DD] bg-[#FDFCF8] text-[#B8892F]">
        <Truck className="h-4.5 w-4.5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#B8892F]">Dostava</p>
        <h2 className="mt-1.5 text-[14px] font-light leading-5 text-[#1F2A44]">Brzo i sigurno do vaših vrata.</h2>
        <p className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.14em] text-[#6F8F72]">
          Besplatna dostava preko {formatter.format(FREE_DELIVERY_THRESHOLD)} RSD
        </p>
      </div>
      <Link href="/dostava-i-placanje" aria-label="Saznajte više o dostavi" className="grid h-8 w-8 shrink-0 place-items-center text-[#B8892F] transition hover:translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </section>
  );
}

function BestSellers({ products }: { products: Product[] }) {
  return (
    <section className="flex min-w-0 flex-col border-y border-[#D7C9B7] bg-transparent py-7">
      <div className="flex min-w-0 items-center justify-between gap-3">
        <h2 className="min-w-0 text-[10px] font-medium uppercase tracking-[0.18em] text-[#1F2A44] sm:text-[12px] sm:tracking-[0.24em]">Najprodavaniji proizvodi</h2>
        <Link href="/proizvodi" className="shrink-0 text-[10px] font-medium uppercase tracking-[0.18em] text-[#6F8F72] transition duration-200 ease-out hover:text-[#1F2A44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">
          <span className="sm:hidden">Sve</span>
          <span className="hidden sm:inline">Pogledajte sve</span>
        </Link>
      </div>
      <div className="mt-6 grid flex-1 gap-3 sm:grid-cols-2 sm:gap-y-8 md:grid-cols-3 xl:grid-cols-4">
        {products.length ? products.map((product) => <BestsellerCard key={product.id} product={product} />) : <EmptyProducts />}
      </div>
    </section>
  );
}

function BestsellerCard({ product }: { product: Product }) {
  return (
    <article className="group/card grid grid-cols-[112px_1fr] gap-3 border border-[#ECE6DD] bg-transparent p-2 shadow-[0_12px_28px_rgba(31,42,68,0.035)] transition duration-200 ease-out hover:border-[#6F8F72] sm:block">
      <div className="relative grid min-h-[132px] place-items-center overflow-hidden bg-transparent sm:aspect-[0.94] sm:min-h-0">
        {product.discount ? (
          <span className={cn("absolute left-2 top-2 z-10 grid min-h-9 min-w-[82px] place-items-center px-2 py-1 text-center text-[9px] font-medium uppercase leading-tight tracking-[0.08em]", saleBadgeClass)}>
            {formatDiscount(product.discount)}
          </span>
        ) : null}
        <ProductImage product={product} className="h-[110px] w-full p-1 group-hover/card:scale-[1.03] sm:h-[132px] sm:p-2 md:h-[148px] md:p-2 xl:h-[176px] xl:p-1" />
      </div>
      <div className="flex min-w-0 flex-col justify-center py-2 sm:block sm:pt-3">
        <p className="truncate text-[9.5px] font-medium uppercase tracking-[0.24em] text-[#6F8F72]">{product.brand}</p>
        <h3 className="mt-2 line-clamp-2 text-[12px] font-light leading-[1.4] text-[#1F2A44] sm:min-h-9">{product.name}</h3>
        <p className="mt-1 truncate text-[11px] text-[#6D665B]">{product.unitPrice || product.category}</p>
        <div className="mt-3 flex items-end justify-between gap-2 sm:mt-3">
          <div>
            <p className="text-[12px] font-medium text-[#1F2A44] md:text-[13px]">{formatter.format(product.price)} RSD</p>
            {product.oldPrice ? <p className="text-xs text-[#6D665B] line-through">{formatter.format(product.oldPrice)} RSD</p> : null}
          </div>
          <AddToCartButton product={product} compact />
        </div>
      </div>
    </article>
  );
}

function EducationSection() {
  return (
    <section className="relative mt-8 flex-1 border-y border-[#D7C9B7] bg-[#FDFCF8]/38 px-5 py-6 xl:mt-6">
      <div aria-hidden="true" className="absolute left-0 top-0 h-px w-20 bg-[#B8892F]" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#B8892F]">Izbor farmaceuta</p>
          <h2 className="mt-2 text-[17px] font-light tracking-[-0.02em] text-[#1F2A44]">Saveti i edukacija</h2>
          <p className="mt-1.5 max-w-[300px] text-[11px] leading-5 text-[#7A746B]">Pouzdane informacije za sigurniji svakodnevni izbor.</p>
        </div>
        <Link href="/blog" className="mt-1 text-[9px] font-medium uppercase tracking-[0.2em] text-[#6F8F72] transition duration-200 ease-out hover:text-[#1F2A44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">
          Svi saveti
        </Link>
      </div>
      <div className="mt-5 border-t border-[#ECE6DD]">
        {advicePosts.map((post, index) => (
          <Link key={post.title} href="/blog" className="group/card grid grid-cols-[18px_64px_1fr_auto] items-center gap-2.5 border-b border-[#ECE6DD] py-3 transition duration-200 ease-out hover:border-[#D7C9B7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35 sm:grid-cols-[22px_76px_1fr_auto] sm:gap-3">
            <span className="self-start pt-1 text-[9px] font-medium tabular-nums tracking-[0.16em] text-[#B8892F]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="relative h-[54px] overflow-hidden bg-[#FDFCF8] sm:h-[58px]">
              <Image src={post.image} alt={post.title} fill sizes="76px" className="object-cover saturate-[0.78] transition duration-300 ease-out group-hover/card:scale-[1.035] group-hover/card:saturate-100" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[8.5px] font-semibold uppercase tracking-[0.16em] text-[#6F8F72]">{post.category}</span>
                <span className="text-[9px] text-[#8A8177]">{post.readTime}</span>
              </div>
              <h3 className="mt-1.5 line-clamp-2 text-[12px] font-light leading-4 text-[#1F2A44]">{post.title}</h3>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#B8892F] opacity-30 transition group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:opacity-100" />
          </Link>
        ))}
      </div>
    </section>
  );
}

function HeroPhotoScene() {
  return (
    <div className="relative h-[210px] w-full max-w-[380px] sm:h-[250px] sm:max-w-[480px] lg:h-[320px] lg:max-w-[680px]">
      <div aria-hidden="true" className="absolute bottom-1 left-1/2 h-20 w-[78%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(31,42,68,0.12),transparent_66%)] blur-xl lg:h-24 lg:w-[72%]" />
      <Link
        href="/kalbiotik-probiotik"
        className="group absolute inset-x-0 bottom-2 mx-auto h-[166px] w-[310px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35 sm:h-[205px] sm:w-[390px] lg:h-[250px] lg:w-[450px] xl:h-[290px] xl:w-[570px]"
        aria-label="Kalbiotik SB probiotik"
      >
        <Image
          src="/kalbiotik-box.png"
          alt="Kalbiotik SB probiotik"
          fill
          priority
          sizes="(min-width: 1280px) 570px, (min-width: 1024px) 450px, (min-width: 640px) 390px, 310px"
          className="object-contain object-center mix-blend-multiply drop-shadow-[0_22px_24px_rgba(31,42,68,0.18)] transition duration-200 ease-out group-hover:scale-[1.018]"
        />
      </Link>
    </div>
  );
}

function ProductImage({
  product,
  className,
}: {
  product: Pick<Product, "brand" | "name" | "image">;
  className?: string;
}) {
  if (!product.image) {
    return (
      <div className="transition duration-200 ease-out">
        <ProductMiniature brand={product.brand} />
      </div>
    );
  }

  return (
    <Image
      src={product.image}
      alt={product.name}
      width={220}
      height={180}
      loading="lazy"
      className={cn("object-contain mix-blend-multiply transition duration-200 ease-out", className)}
    />
  );
}

function EmptyProducts({ compact = false }: { compact?: boolean }) {
  return (
    <div className={cn("border border-[#ECE6DD] bg-[#FDFCF8] p-5 text-sm leading-6 text-[#6D665B]", compact ? "min-w-[280px]" : "col-span-full")}>
      Proizvodi jos nisu izabrani za prikaz na webshopu.
    </div>
  );
}

function ProductMiniature({ brand }: { brand: string }) {
  if (brand.toLowerCase().includes("roche") || brand.toLowerCase().includes("avene")) {
    return (
      <div className="h-16 w-9 rounded-b-lg rounded-t-sm border border-white/80 bg-white shadow-sm">
        <div className="mx-auto mt-2 h-5 w-5 rounded-sm bg-orange-100" />
        <div className="mx-auto mt-2 h-1.5 w-5 rounded-full bg-slate-200" />
      </div>
    );
  }

  if (brand.toLowerCase().includes("biofar") || brand.toLowerCase().includes("nordwell")) {
    return (
      <div className="h-16 w-9 rounded-md bg-blue-800 shadow-sm">
        <div className="h-3 rounded-t-md bg-blue-950" />
        <div className="mx-auto mt-3 h-6 w-6 rounded bg-white/90" />
      </div>
    );
  }

  if (brand.toLowerCase().includes("active") || brand.toLowerCase().includes("derma")) {
    return (
      <div className="h-14 w-20 rounded-lg border border-white/80 bg-white shadow-sm">
        <div className="m-2 h-3 rounded bg-emerald-100" />
        <div className="mx-2 h-2 rounded bg-slate-100" />
      </div>
    );
  }

  return (
    <div className="h-16 w-10 rounded-md bg-amber-800 shadow-sm">
      <div className="h-3 rounded-t-md bg-amber-950" />
      <div className="mx-auto mt-3 h-7 w-7 rounded bg-white/85" />
    </div>
  );
}

