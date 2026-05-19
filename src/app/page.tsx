import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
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
const saleBadgeClass = "bg-[#1F2A44] text-white";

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
        <div className="mx-auto grid max-w-[1480px] gap-6 py-5 md:py-7 xl:grid-cols-[minmax(0,1.82fr)_minmax(350px,0.78fr)] xl:items-start">
          <div className="min-w-0">
            <HeroSection />
            <div className="xl:hidden">
              <CurrentProducts compact />
            </div>
            <CategoryShortcuts />
            <BestSellers />
          </div>

          <aside className="hidden min-w-0 space-y-6 xl:block xl:self-start">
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
    <section className="relative min-h-[386px] overflow-hidden border border-[#ECE6DD] bg-[#FDFCF8] shadow-[0_18px_48px_rgba(31,42,68,0.035)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-0 w-24 bg-gradient-to-r from-[#FBF8F4] to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-0 w-24 bg-gradient-to-l from-[#FBF8F4] to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-16 bg-gradient-to-t from-[#FBF8F4] to-transparent" />
      <div aria-hidden="true" className="pharmacy-hero-cross pointer-events-none absolute -left-10 top-10 z-0 hidden h-52 w-52 text-[#6F8F72] md:block lg:left-[34%] lg:top-6 lg:h-56 lg:w-56">
        <span className="absolute left-1/2 top-0 h-full w-[32%] -translate-x-1/2 rounded-[18px] bg-current" />
        <span className="absolute left-0 top-1/2 h-[32%] w-full -translate-y-1/2 rounded-[18px] bg-current" />
      </div>

      <div className="relative z-10 grid h-full gap-8 py-8 md:py-10 lg:min-h-[386px] lg:grid-cols-[minmax(0,1.08fr)_minmax(280px,0.72fr)] lg:items-center">
        <div className="flex max-w-[620px] flex-col justify-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#6F8F72]">
            Digitalna apoteka
          </p>
          <h1 className="mt-4 text-[30px] font-light leading-[1.03] text-[#1F2A44] md:text-[44px] xl:text-[48px]">
            Pouzdana online apoteka
            <span className="block text-[#1F2A44]">za svakodnevnu negu i zdravlje.</span>
          </h1>
          <p className="mt-4 max-w-[540px] text-sm leading-7 text-[#6D665B] md:text-[15px]">
            Pronađite vitamine, dermokozmetiku, bebi program i kućnu apoteku uz preglednu kupovinu i podršku farmaceuta.
          </p>
          <form className="mt-6 flex h-11 w-full max-w-[620px] items-center border border-[#ECE6DD] bg-[#FDFCF8]/75 pl-4 shadow-[0_12px_34px_rgba(31,42,68,0.025)]">
            <Tablets className="h-4.5 w-4.5 text-[#6F8F72]" aria-hidden="true" />
            <Input
              className="h-full min-w-0 flex-1 border-0 bg-transparent px-4 text-xs shadow-none placeholder:text-[#6D665B] focus-visible:ring-0 md:text-sm"
              placeholder="Pretražite vitamine, negu kože, bebi program..."
              aria-label="Pretraga u hero sekciji"
            />
            <Button className="mr-1 h-9 rounded-none bg-[#1F2A44] px-7 text-[11px] uppercase tracking-[0.16em] text-white transition duration-200 ease-out hover:bg-[#24324A] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">Traži</Button>
          </form>
          <div className="mt-5 flex max-w-[620px] flex-nowrap items-center gap-3 overflow-x-auto border-t border-[#D7C9B7] pb-1 pt-3 md:flex-wrap md:overflow-visible md:pb-0">
            <span className="mr-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#1F2A44]">Popularno</span>
            {["Vitamin D", "Magnezijum", "Kolagen", "Za imunitet", "Bebi nega"].map((chip) => (
              <Link key={chip} href="/proizvodi" className="whitespace-nowrap border-b border-[#ECE6DD] pb-1 text-[11px] font-medium text-[#6D665B] transition duration-200 ease-out hover:border-[#6F8F72] hover:text-[#1F2A44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">
                {chip}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative hidden min-h-[300px] overflow-hidden lg:block">
          <HeroPhotoScene />
        </div>
      </div>
    </section>
  );
}

function CurrentProducts({ compact = false }: { compact?: boolean }) {
  return (
    <section className={cn("bg-transparent", compact ? "py-4" : "h-[386px] py-5")}>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-[12px] font-medium uppercase tracking-[0.24em] text-[#1F2A44]">Aktuelno za vas</p>
        <Link href="/proizvodi" className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#6D665B] transition duration-200 ease-out hover:text-[#6F8F72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">
          Sve
        </Link>
      </div>
      <div className={cn(compact ? "flex gap-3 overflow-x-auto pb-1" : "divide-y divide-[#ECE6DD] border-y border-[#ECE6DD]")}>
        {currentProducts.map((product) => (
          <HorizontalProduct key={product.name} product={product} compact={compact} />
        ))}
      </div>
    </section>
  );
}

function HorizontalProduct({ product, compact = false }: { product: (typeof currentProducts)[number]; compact?: boolean }) {
  return (
    <article className={cn(compact ? "group/card grid min-w-[280px] grid-cols-[78px_1fr_32px] items-center gap-3 border border-[#D7C9B7] bg-transparent p-2 transition duration-200 ease-out hover:border-[#6F8F72]" : "grid grid-cols-[78px_1fr_auto_36px] items-center gap-4 py-4")}>
      <div className={cn("relative grid place-items-center overflow-hidden bg-transparent", compact ? "h-[72px]" : "h-[68px]")}>
        {product.discount ? (
          <span className={cn("absolute left-1 top-1 z-10 grid h-8 w-8 place-items-center text-[10px] font-medium leading-none", saleBadgeClass)}>
            {formatDiscount(product.discount)}
          </span>
        ) : null}
        <ProductImage product={product} className="h-[78px] max-w-[118px] p-1 group-hover/card:scale-[1.035]" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-[9.5px] font-medium uppercase tracking-[0.24em] text-[#6F8F72]">{product.brand}</p>
        <h3 className="mt-1 line-clamp-2 text-[13px] font-light leading-5 text-[#1F2A44]">{product.name}</h3>
        {compact ? (
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-[13px] font-medium text-[#1F2A44]">{formatter.format(product.price)} RSD</span>
            {product.oldPrice ? <span className="text-xs text-[#6D665B] line-through">{formatter.format(product.oldPrice)} RSD</span> : null}
          </div>
        ) : (
          <p className="mt-1 text-xs text-[#6D665B]">{product.category}</p>
        )}
      </div>
      {compact ? <AddToCartButton product={product} compact className="h-7 w-7" /> : <p className="text-sm text-[#1F2A44]">{formatter.format(product.price)} RSD</p>}
      {!compact ? <AddToCartButton product={product} compact className="h-10 w-10" /> : null}
    </article>
  );
}

function DeliveryCard() {
  return (
    <section className="flex items-center gap-4 bg-[#1F2A44] p-4 text-white">
      <span className="grid h-10 w-10 shrink-0 place-items-center border border-white/20 bg-white/10">
        <Truck className="h-5 w-5 text-[#FDFCF8]" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#FDFCF8]">Brza online porudžbina</p>
        <h2 className="mt-1 text-sm font-light leading-5">Dostava i stručno savetovanje bez buke.</h2>
      </div>
      <Link href="/kontakt" className="hidden h-9 shrink-0 items-center justify-center bg-[#FDFCF8] px-4 text-[10px] font-medium uppercase tracking-[0.16em] text-[#1F2A44] transition duration-200 ease-out hover:bg-[#FBF8F4] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:inline-flex">
        Saznaj više
      </Link>
    </section>
  );
}

function CategoryShortcuts() {
  return (
    <section className="mt-6 min-w-0 border-b border-[#D7C9B7] bg-transparent py-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[12px] font-medium uppercase tracking-[0.24em] text-[#1F2A44]">Brza kupovina po kategoriji</h2>
        <Link href="/proizvodi" className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-[#6F8F72] transition duration-200 ease-out hover:text-[#1F2A44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35 sm:inline">
          Sve kategorije
        </Link>
      </div>
      <div className="mt-5 flex w-full min-w-0 gap-3 overflow-x-auto pb-1 lg:grid lg:grid-cols-8 lg:overflow-visible">
        {categories.map((category, index) => {
          const Icon = category.icon;
          const isActive = index === 0;

          return (
            <Link
              key={category.label}
              href={category.href}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "group/card grid h-[82px] min-w-[132px] place-items-center border border-[#ECE6DD] bg-transparent p-2 text-center transition duration-200 ease-out hover:border-[#6F8F72] hover:shadow-[0_14px_34px_rgba(31,42,68,0.04)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35 lg:min-w-0",
                isActive && "border-[#6F8F72]"
              )}
            >
              <span className="grid h-8 w-8 place-items-center text-[#6F8F72]">
                <Icon className="h-4 w-4" />
              </span>
              <span className="mt-1 max-w-[112px] text-balance text-[10px] font-medium uppercase leading-[12px] tracking-[0.12em] text-[#1F2A44]">{category.label}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function BestSellers() {
  return (
    <section className="mt-6 border-b border-[#D7C9B7] bg-transparent py-7">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[12px] font-medium uppercase tracking-[0.24em] text-[#1F2A44]">Najprodavaniji proizvodi</h2>
        <Link href="/proizvodi" className="shrink-0 text-[10px] font-medium uppercase tracking-[0.18em] text-[#6F8F72] transition duration-200 ease-out hover:text-[#1F2A44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">
          Pogledajte sve
        </Link>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 xl:grid-cols-5">
        {bestSellers.map((product) => (
          <BestsellerCard key={product.name} product={product} />
        ))}
      </div>
    </section>
  );
}

function BestsellerCard({ product }: { product: (typeof bestSellers)[number] }) {
  return (
    <article className="group/card border border-[#ECE6DD] bg-transparent p-2 shadow-[0_16px_36px_rgba(31,42,68,0.045)] transition duration-200 ease-out hover:border-[#6F8F72]">
      <div className="relative grid aspect-[0.92] place-items-center overflow-hidden bg-transparent">
        {product.discount ? (
          <span className={cn("absolute left-2 top-2 z-10 grid h-9 w-9 place-items-center text-[10px] font-medium leading-none", saleBadgeClass)}>
            {formatDiscount(product.discount)}
          </span>
        ) : null}
        <ProductImage product={product} className="h-[116px] w-full p-3 group-hover/card:scale-[1.03] md:h-[142px] md:p-4" />
      </div>
      <div className="pt-3">
        <p className="truncate text-[9.5px] font-medium uppercase tracking-[0.24em] text-[#6F8F72]">{product.brand}</p>
        <h3 className="mt-2 line-clamp-2 min-h-9 text-[13px] font-light leading-5 text-[#1F2A44]">{product.name}</h3>
        <p className="mt-1 truncate text-[11px] text-[#6D665B]">{product.info}</p>
        <div className="mt-3 flex items-end justify-between gap-2">
          <div>
            <p className="text-[13px] font-medium text-[#1F2A44] md:text-sm">{formatter.format(product.price)} RSD</p>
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
    <section className="border-y border-[#D7C9B7] bg-transparent py-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[12px] font-medium uppercase tracking-[0.24em] text-[#1F2A44]">Saveti i edukacija</h2>
        <Link href="/blog" className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#6F8F72] transition duration-200 ease-out hover:text-[#1F2A44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">
          Pogledajte sve
        </Link>
      </div>
      <div className="mt-4 space-y-3">
        {advicePosts.map((post) => (
          <Link key={post.title} href="/blog" className="group/card grid grid-cols-[68px_1fr] gap-3 border-b border-[#ECE6DD] pb-3 transition duration-200 ease-out hover:border-[#6F8F72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">
            <div className="relative h-16 overflow-hidden bg-[#FDFCF8]">
              <Image src={post.image} alt={post.title} fill className="object-cover transition duration-200 ease-out group-hover/card:scale-[1.04]" />
            </div>
            <div className="min-w-0 py-1">
              <div className="flex items-center gap-2">
                <span className="bg-[#EEF1E8] px-2 py-1 text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#6F8F72]">{post.category}</span>
                <span className="text-[11px] text-[#6D665B]">{post.readTime}</span>
              </div>
              <h3 className="mt-2 line-clamp-2 text-[13px] font-light leading-4 text-[#1F2A44]">{post.title}</h3>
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

