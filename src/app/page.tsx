import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Baby,
  Bandage,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Tablets,
  Truck,
  Waves,
} from "lucide-react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const formatter = new Intl.NumberFormat("sr-RS");
const formatDiscount = (discount: string) => discount.replace("-", "");
const saleBadgeClass = "rounded-full bg-[#df0037] text-white shadow-[0_8px_18px_rgba(223,0,55,0.20)]";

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
  { label: "Vitamini i suplementi", icon: Tablets, href: "/proizvodi?category=Vitamini%20i%20suplementi" },
  { label: "Dermokozmetika", icon: Sparkles, href: "/proizvodi?category=Dermokozmetika" },
  { label: "Bebi program", icon: Baby, href: "/proizvodi?category=Bebi%20program" },
  { label: "Medicinska sredstva", icon: Stethoscope, href: "/proizvodi?category=Medicinska%20sredstva" },
  { label: "Higijena", icon: Waves, href: "/proizvodi?category=Higijena" },
  { label: "OTC i prva pomoć", icon: Bandage, href: "/proizvodi?category=OTC%20i%20prva%20pomo%C4%87" },
  { label: "Imunitet", icon: ShieldCheck, href: "/proizvodi?filter=popularno" },
  { label: "Zdravlje srca", icon: HeartPulse, href: "/proizvodi?filter=popularno" },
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
      <div className="bg-[#f7f5ef] px-3 md:px-6">
        <div className="mx-auto grid max-w-[1480px] gap-3 bg-white/70 py-3 shadow-[0_24px_90px_rgba(15,23,42,0.06)] md:gap-6 md:py-4 xl:grid-cols-[minmax(0,1.9fr)_minmax(360px,1fr)]">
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
    <section className="overflow-hidden rounded-[16px] bg-gradient-to-br from-emerald-50 via-white to-[#f8fbf8] shadow-[0_16px_50px_rgba(15,54,44,0.04)] md:rounded-[18px] md:rounded-r-[8px]">
      <div className="grid gap-3 p-4 md:gap-5 md:p-6 lg:min-h-[292px] lg:grid-cols-[1.37fr_0.63fr] lg:p-6">
        <div className="flex flex-col justify-center">
          <p className="w-fit rounded-full border border-emerald-900/10 bg-emerald-50 px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.2em] text-emerald-700">
            Digitalna apoteka
          </p>
          <h1 className="mt-3 max-w-4xl text-[28px] font-bold leading-[1.04] tracking-[-0.05em] text-slate-950 md:mt-4 md:text-[34px] xl:text-[36px]">
            Pouzdana online apoteka
            <span className="block text-emerald-700">za svakodnevnu negu i zdravlje.</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-5 text-slate-500 md:mt-3">
            Pronađite vitamine, dermokozmetiku, bebi program i kućnu apoteku uz preglednu kupovinu i podršku farmaceuta.
          </p>
          <form className="mt-3 flex h-10 max-w-[520px] items-center rounded-xl border border-slate-200 bg-white pl-4 shadow-[0_16px_45px_rgba(15,54,44,0.08)] md:mt-4">
            <Tablets className="h-5 w-5 text-emerald-700" aria-hidden="true" />
            <Input
              className="h-full min-w-0 flex-1 border-0 bg-transparent px-4 text-xs shadow-none placeholder:text-slate-400 focus-visible:ring-0 md:text-sm"
              placeholder="Pretražite vitamine, negu kože, bebi program..."
              aria-label="Pretraga u hero sekciji"
            />
            <Button className="mr-1 h-8 rounded-xl bg-emerald-700 px-5 text-xs text-white transition duration-200 ease-out hover:scale-[1.02] hover:bg-emerald-800 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-emerald-600/35">Traži</Button>
          </form>
          <div className="mt-3 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0">
            <span className="mr-1 text-xs font-semibold text-slate-950">Popularno:</span>
            {["Vitamin D", "Magnezijum", "Kolagen", "Za imunitet", "Bebi nega"].map((chip) => (
              <Link key={chip} href="/proizvodi" className="rounded-full border border-emerald-950/10 bg-white px-3 py-1 text-[11px] font-medium text-slate-600 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-200 hover:text-emerald-800 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
                {chip}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative hidden min-h-[268px] overflow-hidden rounded-[14px] bg-[linear-gradient(115deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.72)_45%,rgba(255,255,255,0.95)_100%)] lg:block">
          <HeroPhotoScene />
        </div>
      </div>
    </section>
  );
}

function CurrentProducts({ compact = false }: { compact?: boolean }) {
  return (
    <section className="rounded-[16px] bg-white p-3 shadow-[0_14px_45px_rgba(15,54,44,0.08)] md:p-3.5">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-emerald-700">Aktuelno za vas</p>
        <Link href="/proizvodi" className="text-xs font-semibold text-slate-500 transition duration-200 ease-out hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
          Sve
        </Link>
      </div>
      <div className={cn(compact ? "flex gap-2 overflow-x-auto pb-1" : "space-y-3")}>
        {currentProducts.map((product) => (
          <HorizontalProduct key={product.name} product={product} compact={compact} />
        ))}
      </div>
    </section>
  );
}

function HorizontalProduct({ product, compact = false }: { product: (typeof currentProducts)[number]; compact?: boolean }) {
  return (
    <article className={cn("group/card grid items-center gap-3 rounded-[12px] border border-slate-100 bg-white p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_rgba(15,54,44,0.035)] transition duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_34px_rgba(15,54,44,0.10)]", compact ? "min-w-[260px] grid-cols-[72px_1fr_30px]" : "grid-cols-[82px_1fr_32px] md:grid-cols-[126px_1fr_32px]")}>
      <div className={cn("relative grid place-items-center overflow-hidden bg-white", compact ? "h-[68px]" : "h-[76px]")}>
        {product.discount ? (
          <span className={cn("absolute left-1.5 top-1.5 z-10 grid h-10 w-10 place-items-center text-[12px] font-extrabold leading-none", saleBadgeClass)}>
            {formatDiscount(product.discount)}
          </span>
        ) : null}
        <ProductImage product={product} className="h-[74px] max-w-[112px] p-1.5 group-hover/card:scale-[1.04]" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">{product.brand}</p>
        <h3 className="mt-1 line-clamp-2 text-[13px] font-semibold leading-4 text-slate-950">{product.name}</h3>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-[13px] font-bold text-slate-950">{formatter.format(product.price)} RSD</span>
          {product.oldPrice ? <span className="text-xs text-slate-400 line-through">{formatter.format(product.oldPrice)} RSD</span> : null}
        </div>
      </div>
      <AddToCartButton product={product} compact className="h-7 w-7" />
    </article>
  );
}

function DeliveryCard() {
  return (
    <section className="group/card flex items-center gap-4 rounded-[12px] bg-emerald-800 p-3.5 text-white shadow-[0_18px_50px_rgba(6,78,59,0.18)] transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_22px_56px_rgba(6,78,59,0.22)]">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/20 bg-white/10">
        <Truck className="h-6 w-6 text-emerald-100" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-emerald-100">Brza online porudžbina</p>
        <h2 className="mt-1 text-base font-semibold leading-tight tracking-[-0.03em]">Dostava i stručno savetovanje bez buke.</h2>
      </div>
      <Link href="/kontakt" className="hidden h-9 shrink-0 items-center justify-center rounded-xl bg-white px-4 text-xs font-semibold text-emerald-900 transition duration-200 ease-out hover:scale-[1.02] hover:bg-emerald-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:inline-flex">
        Saznaj više
      </Link>
    </section>
  );
}

function CategoryShortcuts() {
  return (
    <section className="min-w-0 rounded-[16px] bg-white p-3 shadow-[0_14px_45px_rgba(15,54,44,0.04)] md:p-3.5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-base font-semibold tracking-tight text-slate-950">Brza kupovina po kategoriji</h2>
        <Link href="/proizvodi" className="hidden text-sm font-semibold text-emerald-700 transition duration-200 ease-out hover:text-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35 sm:inline">
          Sve kategorije
        </Link>
      </div>
      <div className="mt-3 flex w-full min-w-0 gap-2 overflow-x-auto pb-1 lg:grid lg:grid-cols-9 lg:overflow-visible">
        {categories.map((category, index) => {
          const Icon = category.icon;
          const isActive = index === 0;

          return (
            <Link
              key={category.label}
              href={category.href}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "group/card grid h-[66px] min-w-[78px] place-items-center rounded-xl border border-slate-100 bg-white p-1.5 text-center transition duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-emerald-50/60 hover:shadow-[0_12px_28px_rgba(15,54,44,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35 md:h-[74px] md:min-w-[84px] lg:min-w-0",
                isActive && "border-emerald-200 bg-emerald-50/70"
              )}
            >
              <span className={cn("grid h-8 w-8 place-items-center rounded-2xl bg-white text-emerald-700 shadow-sm transition duration-200 ease-out group-hover/card:scale-105", isActive && "bg-emerald-100")}>
                <Icon className="h-4.5 w-4.5 transition duration-200 ease-out group-hover/card:-translate-y-0.5" />
              </span>
              <span className="mt-1 text-[10px] font-bold leading-[12px] text-slate-950">{category.label}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function BestSellers() {
  return (
    <section className="rounded-[16px] bg-white p-3 shadow-[0_14px_45px_rgba(15,54,44,0.04)] md:p-3.5">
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
    <article className="group/card rounded-[13px] border border-slate-100 bg-white p-2 shadow-[0_10px_28px_rgba(15,54,44,0.04)] transition duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-[0_16px_36px_rgba(15,54,44,0.10)]">
      <div className="relative grid aspect-[1.05] place-items-center overflow-hidden bg-white md:aspect-[1.02]">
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
    <section className="rounded-[16px] bg-white p-3.5 shadow-[0_16px_50px_rgba(15,54,44,0.06)]">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold tracking-tight text-slate-950">Saveti i edukacija</h2>
        <Link href="/blog" className="text-xs font-semibold text-emerald-700 transition duration-200 ease-out hover:text-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
          Pogledajte sve
        </Link>
      </div>
      <div className="mt-3 space-y-3">
        {advicePosts.map((post) => (
          <Link key={post.title} href="/blog" className="group/card grid grid-cols-[70px_1fr] gap-3 rounded-[14px] border border-slate-100 p-2 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-[0_12px_30px_rgba(15,54,44,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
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
    <div className="absolute inset-0">
      <Image
        src="/images/hero-target.png"
        alt="Apotekarski proizvodi na mermernoj podlozi"
        fill
        priority
        sizes="(min-width: 1024px) 34vw, 100vw"
        className="object-cover object-[76%_50%] mix-blend-multiply [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.18)_7%,black_24%,black_100%)]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/16 to-white/5" />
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
