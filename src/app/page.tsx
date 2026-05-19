import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Plus,
  Tablets,
  Truck,
} from "lucide-react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories as mainCategories } from "@/data/categories";
import { cn } from "@/lib/utils";

const formatter = new Intl.NumberFormat("sr-RS");
const formatDiscount = (discount: string) => discount.replace("-", "");
const saleBadgeClass = "rounded-full bg-[#9B6A4F] text-white shadow-[0_8px_18px_rgba(91,61,45,0.16)]";

function toTitleCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

const currentProducts = [
  {
    id: "p1",
    slug: "vitamin-c-cink-30",
    brand: "Apotekar Select",
    name: "Vitamin C + Cink 30 tableta",
    category: "Vitamini i suplementi",
    price: 749,
    oldPrice: 899,
    discount: "-17%",
    available: true,
    tone: "from-emerald-50 to-teal-100",
    image: "/images/vitamin-c-cink.jpg",
  },
  {
    id: "p2",
    slug: "omega-3-softgel",
    brand: "NordWell",
    name: "Omega 3 softgel kapsule",
    category: "Vitamini i suplementi",
    price: 1390,
    available: true,
    tone: "from-sky-50 to-blue-100",
    image: "/images/omega-3.jpg",
  },
  {
    id: "p3",
    slug: "spf-50-fluid",
    brand: "Eucerin",
    name: "Sun Oil Control SPF50+ krema",
    category: "Dermokozmetika",
    price: 2290,
    oldPrice: 2590,
    discount: "-12%",
    available: true,
    tone: "from-amber-50 to-orange-100",
    image: "/images/spf50.jpg",
  },
];

const bestSellers = [
  {
    id: "p9",
    slug: "vitamin-d3-2000",
    brand: "Natural Wealth",
    name: "Vitamin D3 2000 IU",
    category: "Vitamini i suplementi",
    info: "60 kapsula",
    price: 990,
    oldPrice: 1190,
    discount: "-17%",
    available: true,
    tone: "from-emerald-50 to-teal-100",
    image: "/images/vitamin-d3.jpg",
  },
  {
    id: "p10",
    slug: "magnezijum-375",
    brand: "Biofar",
    name: "Magnezijum 375",
    category: "Vitamini i suplementi",
    info: "20 direkt kesica",
    price: 820,
    available: true,
    tone: "from-sky-50 to-blue-100",
    image: "/images/magnezijum.webp",
  },
  {
    id: "p11",
    slug: "hyaluron-filler-spf30",
    brand: "Eucerin",
    name: "Hyaluron-Filler dnevna krema SPF30",
    category: "Dermokozmetika",
    info: "50 ml",
    price: 1890,
    oldPrice: 2190,
    discount: "-14%",
    available: true,
    tone: "from-amber-50 to-orange-100",
    image: "/images/hyaluron-spf30.jpg",
  },
  {
    id: "p12",
    slug: "super-collagen-c",
    brand: "Natural Wealth",
    name: "Super Collagen C",
    category: "Vitamini i suplementi",
    info: "60 tableta",
    price: 1740,
    available: true,
    tone: "from-rose-50 to-orange-100",
    image: "/images/kolagen.webp",
  },
  {
    id: "p13",
    slug: "vitamin-c-cink-d3",
    brand: "Bivits Activa",
    name: "Vitamin C 1000 + Cink + D3",
    category: "Vitamini i suplementi",
    info: "60 tableta",
    price: 690,
    available: true,
    tone: "from-cyan-50 to-sky-100",
    image: "/images/termalna-voda.jpg",
  },
];

const categories = [
  ...mainCategories.map((category) => ({
    label: toTitleCase(category.name),
    icon: category.icon,
    href: `/proizvodi?category=${encodeURIComponent(category.name)}`,
  })),
  { label: "Sve kategorije", icon: ArrowRight, href: "/proizvodi" },
];

const advicePosts = [
  { category: "Probava", title: "Probiotici: kako izabrati pravi preparat?", readTime: "5 min", image: "/images/blog-probiotici.png" },
  { category: "Suplementi", title: "Šta je cink i koja je njegova uloga?", readTime: "4 min", image: "/images/blog-cink.jpg" },
  { category: "Ishrana", title: "Koliko proteina dnevno je potrebno?", readTime: "6 min", image: "/images/blog-proteini.jpg" },
];

export default function Home() {
  return (
    <PageShell>
      <div className="bg-[#FBF8F4] px-3 md:px-6">
        <div className="mx-auto grid max-w-[1480px] gap-3 py-3 md:gap-6 md:py-4 xl:grid-cols-[minmax(0,1.9fr)_minmax(360px,1fr)]">
          <div className="min-w-0 space-y-3">
            <HeroSection />
            <div className="xl:hidden">
              <CurrentProducts compact />
            </div>
            <CategoryShortcuts />
            <BestSellers />
          </div>

          <aside className="hidden min-w-0 space-y-3.5 xl:sticky xl:top-28 xl:block xl:self-start">
            <CurrentProducts />
            <DeliveryCard />
            <EducationSection />
          </aside>
        </div>
      </div>
    </PageShell>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[18px] bg-[#FDFCF8] shadow-[0_18px_54px_rgba(76,61,43,0.06)]">
      <div aria-hidden="true" className="pharmacy-hero-cross pointer-events-none absolute -left-8 top-8 z-0 hidden h-56 w-56 text-[#6F8F72] md:block lg:left-[32%] lg:top-2 lg:h-64 lg:w-64">
        <span className="absolute left-1/2 top-0 h-full w-[34%] -translate-x-1/2 rounded-[24px] bg-current" />
        <span className="absolute left-0 top-1/2 h-[34%] w-full -translate-y-1/2 rounded-[24px] bg-current" />
      </div>

      <div className="relative z-10 grid gap-5 p-5 md:p-7 lg:min-h-[312px] lg:grid-cols-[1.28fr_0.72fr] lg:p-8">
        <div className="flex flex-col justify-center">
          <p className="w-fit rounded-full border border-[#ECE6DD] bg-[#EEF1E8] px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#6F8F72]">
            Digitalna apoteka
          </p>
          <h1 className="mt-3 max-w-4xl text-[28px] font-bold leading-[1.04] tracking-[-0.05em] text-[#1F2A44] md:mt-4 md:text-[38px] xl:text-[42px]">
            Pouzdana online apoteka
            <span className="block text-[#6F8F72]">za svakodnevnu negu i zdravlje.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#586173] md:text-[15px]">
            Pronađite vitamine, dermokozmetiku, bebi program i kućnu apoteku uz preglednu kupovinu i podršku farmaceuta.
          </p>
          <form className="mt-5 flex h-11 max-w-[560px] items-center rounded-full border border-[#ECE6DD] bg-[#FBF8F4] pl-4 shadow-[0_14px_34px_rgba(76,61,43,0.06)]">
            <Tablets className="h-5 w-5 text-[#6F8F72]" aria-hidden="true" />
            <Input
              className="h-full min-w-0 flex-1 border-0 bg-transparent px-4 text-xs shadow-none placeholder:text-slate-400 focus-visible:ring-0 md:text-sm"
              placeholder="Pretražite vitamine, negu kože, bebi program..."
              aria-label="Pretraga u hero sekciji"
            />
            <Button className="mr-1 h-9 rounded-full bg-[#1F2A44] px-6 text-xs text-white transition duration-200 ease-out hover:scale-[1.02] hover:bg-[#24324A] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">Traži</Button>
          </form>
          <Link
            href="/kontakt"
            className="pharmacy-advice-pulse mt-3 inline-flex h-10 w-fit items-center gap-2 rounded-full border border-[#DDE5D9] bg-[#FDFCF8]/92 px-4 text-[12px] font-semibold text-[#1F2A44] shadow-[0_12px_28px_rgba(76,61,43,0.08)] backdrop-blur transition duration-200 ease-out hover:-translate-y-0.5 hover:border-[#6F8F72] hover:text-[#24324A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#EEF1E8] text-[#6F8F72]">
              <Plus className="h-3.5 w-3.5 stroke-[2.4]" aria-hidden="true" />
            </span>
            Pitaj farmaceuta
          </Link>
          <div className="mt-3 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0">
            <span className="mr-1 text-xs font-semibold text-slate-950">Popularno:</span>
            {["Vitamin D", "Magnezijum", "Kolagen", "Za imunitet", "Bebi nega"].map((chip) => (
              <Link key={chip} href="/proizvodi" className="rounded-full border border-[#ECE6DD] bg-[#FDFCF8] px-3 py-1 text-[11px] font-medium text-[#4D5363] transition duration-200 ease-out hover:-translate-y-0.5 hover:border-[#6F8F72] hover:text-[#1F2A44] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">
                {chip}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative hidden min-h-[268px] overflow-hidden lg:block">
          <HeroPhotoScene />
        </div>
      </div>
    </section>
  );
}

function CurrentProducts({ compact = false }: { compact?: boolean }) {
  return (
    <section className="rounded-[16px] border border-[#F4F1E9] bg-[#FDFCF8] p-4 shadow-[0_12px_34px_rgba(76,61,43,0.05)] md:p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-emerald-700">Aktuelno za vas</p>
        <Link href="/proizvodi" className="text-xs font-semibold text-slate-500 transition duration-200 ease-out hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
          Sve
        </Link>
      </div>
      <div className={cn(compact ? "flex gap-2 overflow-x-auto pb-1" : "divide-y divide-[#ECE6DD] border-y border-[#ECE6DD]")}>
        {currentProducts.map((product) => (
          <HorizontalProduct key={product.name} product={product} compact={compact} />
        ))}
      </div>
    </section>
  );
}

function HorizontalProduct({ product, compact = false }: { product: (typeof currentProducts)[number]; compact?: boolean }) {
  return (
    <article className={cn(compact ? "group/card grid min-w-[260px] items-center gap-3 rounded-[12px] border border-[#F3F0E8] bg-[#FDFCF8] p-2 shadow-[0_8px_22px_rgba(76,61,43,0.035)] transition duration-200 ease-out hover:-translate-y-0.5 hover:border-[#C8D5C7] hover:shadow-[0_14px_34px_rgba(76,61,43,0.08)] grid-cols-[72px_1fr_30px]" : "grid grid-cols-[88px_1fr_auto_40px] items-center gap-5 py-5 md:grid-cols-[96px_1fr_auto_40px]")}>
      <div className={cn("relative grid place-items-center overflow-hidden bg-transparent", compact ? "h-[68px]" : "h-[76px]")}>
        {product.discount ? (
          <span className={cn("absolute left-1.5 top-1.5 z-10 grid h-10 w-10 place-items-center text-[12px] font-extrabold leading-none", compact ? saleBadgeClass : "rounded-full bg-[#9B6A4F] text-white")}>
            {formatDiscount(product.discount)}
          </span>
        ) : null}
        <ProductImage product={product} className="h-[74px] max-w-[112px] p-1.5 group-hover/card:scale-[1.04]" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">{product.brand}</p>
        <h3 className="mt-1 line-clamp-2 text-[13px] font-semibold leading-4 text-slate-950">{product.name}</h3>
        {compact ? (
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-[13px] font-bold text-slate-950">{formatter.format(product.price)} RSD</span>
            {product.oldPrice ? <span className="text-xs text-slate-400 line-through">{formatter.format(product.oldPrice)} RSD</span> : null}
          </div>
        ) : (
          <p className="mt-1 text-sm text-[#6D665B]">{product.category}</p>
        )}
      </div>
      {compact ? <AddToCartButton product={product} compact className="h-7 w-7" /> : <p className="text-sm text-[#1F2A44]">{formatter.format(product.price)} RSD</p>}
      {!compact ? <AddToCartButton product={product} compact className="h-10 w-10" /> : null}
    </article>
  );
}

function DeliveryCard() {
  return (
    <section className="group/card flex items-center gap-4 rounded-[12px] bg-[#1F2A44] p-3.5 text-white shadow-[0_18px_50px_rgba(31,42,68,0.16)] transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_22px_56px_rgba(31,42,68,0.2)]">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/20 bg-white/10">
        <Truck className="h-6 w-6 text-[#E7E0D4]" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-emerald-100">Brza online porudžbina</p>
        <h2 className="mt-1 text-base font-semibold leading-tight tracking-[-0.03em]">Dostava i stručno savetovanje bez buke.</h2>
      </div>
      <Link href="/kontakt" className="hidden h-9 shrink-0 items-center justify-center rounded-xl bg-[#FDFCF8] px-4 text-xs font-semibold text-[#1F2A44] transition duration-200 ease-out hover:scale-[1.02] hover:bg-[#FBF8F4] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:inline-flex">
        Saznaj više
      </Link>
    </section>
  );
}

function CategoryShortcuts() {
  return (
    <section className="min-w-0 rounded-[16px] bg-[#FDFCF8] p-4 shadow-[0_14px_45px_rgba(76,61,43,0.05)] md:p-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-base font-semibold tracking-tight text-[#1F2A44]">Brza kupovina po kategoriji</h2>
        <Link href="/proizvodi" className="hidden text-sm font-semibold text-[#6F8F72] transition duration-200 ease-out hover:text-[#1F2A44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35 sm:inline">
          Sve kategorije
        </Link>
      </div>
      <div className="mt-4 flex w-full min-w-0 gap-3 overflow-x-auto pb-1 lg:grid lg:grid-cols-8 lg:overflow-visible">
        {categories.map((category, index) => {
          const Icon = category.icon;
          const isActive = index === 0;

          return (
            <Link
              key={category.label}
              href={category.href}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "group/card grid h-[82px] min-w-[132px] place-items-center rounded-xl border border-[#ECE6DD] bg-[#FDFCF8] p-2 text-center transition duration-200 ease-out hover:-translate-y-0.5 hover:border-[#6F8F72] hover:bg-[#EEF1E8]/70 hover:shadow-[0_12px_28px_rgba(76,61,43,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35 lg:min-w-0",
                isActive && "border-[#6F8F72] bg-[#EEF1E8]"
              )}
            >
              <span className={cn("grid h-8 w-8 place-items-center rounded-2xl bg-[#FBF8F4] text-[#6F8F72] shadow-sm transition duration-200 ease-out group-hover/card:scale-105", isActive && "bg-[#FDFCF8]")}>
                <Icon className="h-4.5 w-4.5 transition duration-200 ease-out group-hover/card:-translate-y-0.5" />
              </span>
              <span className="mt-1 max-w-[112px] text-balance text-[10px] font-bold leading-[12px] text-[#1F2A44]">{category.label}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function BestSellers() {
  return (
    <section className="rounded-[16px] border border-[#F4F1E9] bg-[#FDFCF8] p-3 shadow-[0_12px_34px_rgba(76,61,43,0.045)] md:p-3.5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-base font-semibold tracking-[-0.035em] text-slate-950 md:text-xl">Najprodavaniji proizvodi</h2>
        <Link href="/proizvodi" className="shrink-0 text-sm font-semibold text-emerald-700 transition duration-200 ease-out hover:text-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
          Pogledajte sve
        </Link>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2.5 md:mt-4 md:grid-cols-3 md:gap-3 xl:grid-cols-5">
        {bestSellers.map((product) => (
          <BestsellerCard key={product.name} product={product} />
        ))}
      </div>
    </section>
  );
}

function BestsellerCard({ product }: { product: (typeof bestSellers)[number] }) {
  return (
    <article className="group/card rounded-[13px] border border-[#F3F0E8] bg-[#FDFCF8] p-2 shadow-[0_8px_24px_rgba(76,61,43,0.04)] transition duration-200 ease-out hover:-translate-y-0.5 hover:border-[#C8D5C7] hover:shadow-[0_14px_32px_rgba(76,61,43,0.08)]">
      <div className="relative grid aspect-[1.05] place-items-center overflow-hidden bg-transparent md:aspect-[1.02]">
        {product.discount ? (
          <span className={cn("absolute left-2 top-2 z-10 grid h-11 w-11 place-items-center text-[13px] font-extrabold leading-none md:h-12 md:w-12 md:text-[14px]", saleBadgeClass)}>
            {formatDiscount(product.discount)}
          </span>
        ) : null}
        <ProductImage product={product} className="h-[92px] w-full p-2 group-hover/card:scale-[1.04] md:h-[118px] md:p-3" />
      </div>
      <div className="px-1 pb-1 pt-2 md:pt-3">
        <p className="truncate text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">{product.brand}</p>
        <h3 className="mt-1 line-clamp-2 min-h-8 text-[12px] font-semibold leading-4 text-slate-950 md:text-[13px]">{product.name}</h3>
        <p className="mt-1 truncate text-[11px] text-slate-500">{product.info}</p>
        <div className="mt-2 flex items-end justify-between gap-2">
          <div>
            <p className="text-[13px] font-bold text-slate-950 md:text-sm">{formatter.format(product.price)} RSD</p>
            {product.oldPrice ? <p className="text-xs text-slate-400 line-through">{formatter.format(product.oldPrice)} RSD</p> : null}
          </div>
          <AddToCartButton product={product} compact />
        </div>
      </div>
    </article>
  );
}

function EducationSection() {
  return (
    <section className="rounded-[16px] border border-[#F4F1E9] bg-[#FDFCF8] p-3.5 shadow-[0_14px_38px_rgba(76,61,43,0.05)]">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold tracking-tight text-slate-950">Saveti i edukacija</h2>
        <Link href="/blog" className="text-xs font-semibold text-emerald-700 transition duration-200 ease-out hover:text-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
          Pogledajte sve
        </Link>
      </div>
      <div className="mt-3 space-y-3">
        {advicePosts.map((post) => (
          <Link key={post.title} href="/blog" className="group/card grid grid-cols-[70px_1fr] gap-3 rounded-[14px] border border-[#F3F0E8] p-2 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-[#C8D5C7] hover:shadow-[0_12px_28px_rgba(76,61,43,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
            <div className="relative h-16 overflow-hidden rounded-2xl bg-slate-50">
              <Image src={post.image} alt={post.title} fill className="object-cover transition duration-200 ease-out group-hover/card:scale-[1.04]" />
            </div>
            <div className="min-w-0 py-1">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700">{post.category}</span>
                <span className="text-[11px] text-slate-400">{post.readTime}</span>
              </div>
              <h3 className="mt-2 line-clamp-2 text-[13px] font-semibold leading-4 text-slate-950">{post.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function HeroPhotoScene() {
  return (
    <div className="absolute -inset-y-8 -left-16 -right-8">
      <Image
        src="/images/hero-target.png"
        alt="Apotekarski proizvodi na mermernoj podlozi"
        fill
        priority
        sizes="(min-width: 1024px) 34vw, 100vw"
        className="object-cover object-[76%_50%] mix-blend-multiply [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.08)_10%,rgba(0,0,0,0.58)_25%,black_42%,black_82%,rgba(0,0,0,0.72)_92%,transparent_100%)]"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_50%,#FDFCF8_0%,rgba(253,252,248,0.94)_20%,rgba(253,252,248,0.48)_42%,transparent_66%)]" />
    </div>
  );
}

function ProductImage({
  product,
  className,
}: {
  product: { brand: string; name: string; image?: string };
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

