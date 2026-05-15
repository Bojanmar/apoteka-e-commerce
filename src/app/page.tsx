import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Baby,
  Bandage,
  CreditCard,
  HeartPulse,
  Plus,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Tablets,
  Truck,
  UsersRound,
  Waves,
} from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const formatter = new Intl.NumberFormat("sr-RS");

const currentProducts = [
  {
    brand: "Apotekar Select",
    name: "Vitamin C + Cink 30 tableta",
    price: 749,
    oldPrice: 899,
    discount: "-17%",
    tone: "from-emerald-50 to-teal-100",
    image: "/images/vitamin-c-cink.jpg",
  },
  {
    brand: "NordWell",
    name: "Omega 3 softgel kapsule",
    price: 1390,
    tone: "from-sky-50 to-blue-100",
    image: "/images/omega-3.jpg",
  },
  {
    brand: "Eucerin",
    name: "Sun Oil Control SPF50+ krema",
    price: 2290,
    oldPrice: 2590,
    discount: "-12%",
    tone: "from-amber-50 to-orange-100",
    image: "/images/spf50.jpg",
  },
];

const bestSellers = [
  {
    brand: "Natural Wealth",
    name: "Vitamin D3 2000 IU",
    info: "60 kapsula",
    price: 990,
    oldPrice: 1190,
    discount: "-17%",
    tone: "from-emerald-50 to-teal-100",
    image: "/images/vitamin-d3.jpg",
  },
  {
    brand: "Biofar",
    name: "Magnezijum 375",
    info: "20 direkt kesica",
    price: 820,
    tone: "from-sky-50 to-blue-100",
    image: "/images/magnezijum.webp",
  },
  {
    brand: "Eucerin",
    name: "Hyaluron-Filler dnevna krema SPF30",
    info: "50 ml",
    price: 1890,
    oldPrice: 2190,
    discount: "-14%",
    tone: "from-amber-50 to-orange-100",
    image: "/images/hyaluron-spf30.jpg",
  },
  {
    brand: "Natural Wealth",
    name: "Super Collagen C",
    info: "60 tableta",
    price: 1740,
    tone: "from-rose-50 to-orange-100",
    image: "/images/kolagen.webp",
  },
  {
    brand: "Bivits Activa",
    name: "Vitamin C 1000 + Cink + D3",
    info: "60 tableta",
    price: 690,
    tone: "from-cyan-50 to-sky-100",
    image: "/images/termalna-voda.jpg",
  },
];

const categories = [
  { label: "Vitamini i suplementi", icon: Tablets },
  { label: "Dermokozmetika", icon: Sparkles },
  { label: "Bebi program", icon: Baby },
  { label: "Medicinska sredstva", icon: Stethoscope },
  { label: "Higijena", icon: Waves },
  { label: "OTC i prva pomoć", icon: Bandage },
  { label: "Imunitet", icon: ShieldCheck },
  { label: "Zdravlje srca", icon: HeartPulse },
  { label: "Sve kategorije", icon: ArrowRight },
];

const advicePosts = [
  { category: "Imunitet", title: "Kako ojačati imunitet u prelaznom periodu?", readTime: "4 min", tone: "from-stone-100 to-emerald-50", visual: "immune" },
  { category: "Nega kože", title: "Rutina nege kože u 5 koraka", readTime: "5 min", tone: "from-stone-100 to-rose-50", visual: "skin" },
  { category: "Bebi nega", title: "Nega osetljive bebi kože", readTime: "3 min", tone: "from-amber-50 to-orange-100", visual: "baby" },
];

const trustCards = [
  { title: "Licencirana apoteka", text: "Proveren apotekarski identitet.", icon: ShieldCheck },
  { title: "Stručni savet", text: "Tim farmaceuta za jasniji izbor.", icon: UsersRound },
  { title: "Brza dostava", text: "Pouzdana online porudžbina.", icon: Truck },
  { title: "Sigurno plaćanje", text: "Jednostavan i zaštićen checkout.", icon: CreditCard },
];

export default function Home() {
  return (
    <PageShell>
      <div className="bg-[#f7f5ef] px-4 md:px-6">
        <div className="mx-auto grid max-w-[1480px] gap-6 bg-white/70 py-4 shadow-[0_24px_90px_rgba(15,23,42,0.06)] xl:grid-cols-[minmax(0,1.9fr)_minmax(360px,1fr)]">
          <div className="min-w-0 space-y-3.5">
            <HeroSection />
            <CategoryShortcuts />
            <BestSellers />
            <BottomTrust />
          </div>

          <aside className="min-w-0 space-y-3.5 xl:sticky xl:top-28 xl:self-start">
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
    <section className="overflow-hidden rounded-[18px] bg-gradient-to-br from-emerald-50 via-white to-[#f8fbf8] shadow-[0_16px_50px_rgba(15,54,44,0.04)] md:rounded-r-[8px]">
      <div className="grid gap-5 p-5 md:p-6 lg:min-h-[292px] lg:grid-cols-[1.37fr_0.63fr] lg:p-6">
        <div className="flex flex-col justify-center">
          <p className="w-fit rounded-full border border-emerald-900/10 bg-emerald-50 px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.2em] text-emerald-700">
            Digitalna apoteka
          </p>
          <h1 className="mt-4 max-w-4xl text-3xl font-bold leading-[1.05] tracking-[-0.05em] text-slate-950 md:text-[34px] xl:text-[36px]">
            Zdravstvena kupovina
            <span className="block text-emerald-700">koja deluje mirno, jasno i stručno.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-5 text-slate-500">
            Pronađite vitamine, dermokozmetiku, bebi program i kućnu apoteku uz preglednu kupovinu i podršku farmaceuta.
          </p>
          <form className="mt-4 flex h-10 max-w-[520px] items-center rounded-xl border border-slate-200 bg-white pl-4 shadow-[0_16px_45px_rgba(15,54,44,0.08)]">
            <Tablets className="h-5 w-5 text-emerald-700" aria-hidden="true" />
            <Input
              className="h-full min-w-0 flex-1 border-0 bg-transparent px-4 text-xs shadow-none placeholder:text-slate-400 focus-visible:ring-0 md:text-sm"
              placeholder="Pretražite vitamine, negu kože, bebi program..."
              aria-label="Pretraga u hero sekciji"
            />
            <Button className="mr-1 h-8 rounded-xl bg-emerald-700 px-5 text-xs text-white transition duration-200 ease-out hover:scale-[1.02] hover:bg-emerald-800 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-emerald-600/35">Traži</Button>
          </form>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold text-slate-950">Popularno:</span>
            {["Vitamin D", "Magnezijum", "Kolagen", "Za imunitet", "Bebi nega"].map((chip) => (
              <Link key={chip} href="/proizvodi" className="rounded-full border border-emerald-950/10 bg-white px-3 py-1 text-[11px] font-medium text-slate-600 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-200 hover:text-emerald-800 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
                {chip}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative hidden min-h-[268px] overflow-hidden rounded-[14px] bg-[linear-gradient(115deg,rgba(236,253,245,0)_0%,rgba(236,253,245,0.42)_45%,rgba(255,255,255,0.9)_100%)] lg:block">
          <HeroPhotoScene />
        </div>
      </div>
    </section>
  );
}

function CurrentProducts() {
  return (
    <section className="rounded-[16px] bg-white p-3.5 shadow-[0_14px_45px_rgba(15,54,44,0.08)]">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-emerald-700">Aktuelno za vas</p>
        <Link href="/proizvodi" className="text-xs font-semibold text-slate-500 transition duration-200 ease-out hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
          Sve
        </Link>
      </div>
      <div className="space-y-3">
        {currentProducts.map((product) => (
          <HorizontalProduct key={product.name} product={product} />
        ))}
      </div>
    </section>
  );
}

function HorizontalProduct({ product }: { product: (typeof currentProducts)[number] }) {
  return (
    <article className="group/card grid grid-cols-[82px_1fr_32px] items-center gap-3 rounded-[12px] border border-slate-100 bg-white p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_rgba(15,54,44,0.035)] transition duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_34px_rgba(15,54,44,0.10)] md:grid-cols-[126px_1fr_32px]">
      <div className="relative grid h-[76px] place-items-center overflow-hidden bg-white">
        {product.discount ? <span className="absolute left-2 top-2 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-emerald-700">{product.discount}</span> : null}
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
      <button className="grid h-7 w-7 place-items-center rounded-full bg-emerald-700 text-white transition duration-200 ease-out hover:scale-105 hover:bg-emerald-800 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35" aria-label={`Dodaj ${product.name} u korpu`}>
        <Plus className="h-4 w-4 transition duration-200 ease-out group-hover/card:rotate-90" />
      </button>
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
    <section className="min-w-0 rounded-[16px] bg-white p-3.5 shadow-[0_14px_45px_rgba(15,54,44,0.04)]">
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
              href="/proizvodi"
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "group/card grid h-[74px] min-w-[84px] place-items-center rounded-xl border border-slate-100 bg-white p-1.5 text-center transition duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-emerald-50/60 hover:shadow-[0_12px_28px_rgba(15,54,44,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35 lg:min-w-0",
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
    <section className="rounded-[16px] bg-white p-3.5 shadow-[0_14px_45px_rgba(15,54,44,0.04)]">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-[-0.035em] text-slate-950">Najprodavaniji proizvodi</h2>
        <Link href="/proizvodi" className="shrink-0 text-sm font-semibold text-emerald-700 transition duration-200 ease-out hover:text-emerald-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
          Pogledajte sve
        </Link>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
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
      <div className="relative grid aspect-[1.02] place-items-center overflow-hidden bg-white">
        {product.discount ? <span className="absolute left-2 top-2 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-emerald-700">{product.discount}</span> : null}
        <ProductImage product={product} className="h-[118px] w-full p-3 group-hover/card:scale-[1.04]" />
      </div>
      <div className="px-1 pb-1 pt-3">
        <p className="truncate text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">{product.brand}</p>
        <h3 className="mt-1 line-clamp-2 min-h-8 text-[13px] font-semibold leading-4 text-slate-950">{product.name}</h3>
        <p className="mt-1 truncate text-[11px] text-slate-500">{product.info}</p>
        <div className="mt-2 flex items-end justify-between gap-2">
          <div>
            <p className="text-sm font-bold text-slate-950">{formatter.format(product.price)} RSD</p>
            {product.oldPrice ? <p className="text-xs text-slate-400 line-through">{formatter.format(product.oldPrice)} RSD</p> : null}
          </div>
          <button className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-700 text-white transition duration-200 ease-out hover:scale-105 hover:bg-emerald-800 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35" aria-label={`Dodaj ${product.name} u korpu`}>
            <Plus className="h-4 w-4 transition duration-200 ease-out group-hover/card:rotate-90" />
          </button>
        </div>
      </div>
    </article>
  );
}

function BottomTrust() {
  return (
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {trustCards.map((card) => {
        const Icon = card.icon;

        return (
          <article key={card.title} className="group/card flex items-center gap-3 rounded-[12px] bg-white p-2.5 shadow-[0_10px_28px_rgba(15,54,44,0.04)] transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(15,54,44,0.08)]">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-emerald-700 transition duration-200 ease-out group-hover/card:scale-105">
              <Icon className="h-4.5 w-4.5 transition duration-200 ease-out group-hover/card:-translate-y-0.5" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-slate-950">{card.title}</h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">{card.text}</p>
            </div>
          </article>
        );
      })}
    </section>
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
            <div className={`grid h-16 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br ${post.tone}`}>
              <div className="transition duration-200 ease-out group-hover/card:scale-[1.04]">
                <AdviceVisual type={post.visual} />
              </div>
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
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/70 via-white/10 to-white/5" />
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

function AdviceVisual({ type }: { type: string }) {
  if (type === "baby") {
    return (
      <div className="relative h-13 w-13">
        <div className="absolute bottom-1 left-2 h-8 w-9 rounded-[45%] bg-[#f4c7aa]" />
        <div className="absolute left-3 top-1 h-8 w-8 rounded-full bg-[#ffd8bf] shadow-sm" />
        <div className="absolute left-5 top-3 h-1 w-1 rounded-full bg-slate-500" />
        <div className="absolute right-4 top-3 h-1 w-1 rounded-full bg-slate-500" />
      </div>
    );
  }

  if (type === "skin") {
    return (
      <div className="relative h-13 w-13">
        <div className="absolute bottom-0 left-3 h-8 w-7 rounded-t-full bg-[#f1c3a7]" />
        <div className="absolute left-3 top-1 h-8 w-8 rounded-full bg-[#ffd8bf] shadow-sm" />
        <div className="absolute left-2 top-0 h-5 w-9 rounded-t-full bg-[#7c4a36]" />
        <div className="absolute right-1 top-7 h-5 w-2 rotate-[-22deg] rounded-full bg-[#ffd8bf]" />
      </div>
    );
  }

  return (
    <div className="relative h-13 w-13">
      <div className="absolute bottom-0 left-3 h-8 w-7 rounded-t-full bg-[#d7c0ad]" />
      <div className="absolute left-3 top-1 h-8 w-8 rounded-full bg-[#f2c6aa] shadow-sm" />
      <div className="absolute left-2 top-0 h-5 w-9 rounded-t-full bg-[#5f3b2e]" />
      <div className="absolute left-0 top-7 h-4 w-3 rotate-[28deg] rounded-full bg-[#f2c6aa]" />
      <div className="absolute right-0 top-7 h-4 w-3 rotate-[-28deg] rounded-full bg-[#f2c6aa]" />
    </div>
  );
}
