"use client";

import Image from "next/image";
import Link from "next/link";
import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Baby,
  BadgePercent,
  ChevronDown,
  CreditCard,
  FlaskConical,
  HeartPulse,
  Leaf,
  LayoutGrid,
  Menu,
  Pill,
  Search,
  ShieldCheck,
  ShieldPlus,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Tablets,
  Truck,
  UsersRound,
  X,
} from "lucide-react";
import { CategorySegmentedNav } from "@/components/category-segmented-nav";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { categories } from "@/data/categories";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

type HeaderCategory = {
  name: string;
  count?: number;
};

const navItems = [
  { label: "Kalbiotik SB", href: "/kalbiotik-probiotik" },
  { label: "Proizvodi", href: "/proizvodi" },
  { label: "Saveti", href: "/blog" },
  { label: "Kontakt", href: "/kontakt" },
];

function toTitleCase(value: string) {
  return value
    .toLocaleLowerCase("sr-RS")
    .split(" ")
    .map((word) => (word ? `${word[0].toLocaleUpperCase("sr-RS")}${word.slice(1)}` : word))
    .join(" ");
}

function isSystemCategory(name: string) {
  const normalized = name.toLocaleUpperCase("sr-RS");
  return normalized === "AKCIJA" || normalized === "AKCIJE" || normalized === "NELEK" || normalized === "UNCATEGORIZED";
}

function categoryByName(name: string) {
  return categories.find((category) => category.name === name);
}

function iconForCategory(name: string) {
  const normalized = name.toLocaleLowerCase("sr-RS");
  const staticCategory = categoryByName(name);
  if (staticCategory) return staticCategory.icon;
  if (normalized.includes("deč") || normalized.includes("dec") || normalized.includes("bebe") || normalized.includes("hrana")) return Baby;
  if (normalized.includes("kozmet") || normalized.includes("nega") || normalized.includes("koža") || normalized.includes("koza")) return Sparkles;
  if (normalized.includes("vitamin") || normalized.includes("mineral") || normalized.includes("imunitet")) return ShieldPlus;
  if (normalized.includes("prehlad") || normalized.includes("kašalj") || normalized.includes("kasalj")) return HeartPulse;
  if (normalized.includes("čaj") || normalized.includes("caj")) return Leaf;
  if (normalized.includes("oprema") || normalized.includes("aparat") || normalized.includes("materijal")) return Stethoscope;
  if (normalized.includes("probiotic") || normalized.includes("enzim")) return FlaskConical;
  if (normalized.includes("srce") || normalized.includes("hemoroid")) return HeartPulse;
  if (normalized.includes("kosti")) return ShieldCheck;
  if (normalized.includes("lek") || normalized.includes("apotek")) return Pill;
  return Tablets;
}

const trustItems = [
  { label: "Online apoteka", icon: ShieldCheck },
  { label: "Besplatna dostava preko 6.000 RSD", icon: Truck },
  { label: "Stručni tim farmaceuta", icon: UsersRound },
  { label: "Sigurno plaćanje", icon: CreditCard },
];

function getHeaderCategories(catalogCategories?: HeaderCategory[]): HeaderCategory[] {
  const dynamicCategories = (catalogCategories ?? [])
    .filter((category) => category.name && !isSystemCategory(category.name));

  if (catalogCategories) return dynamicCategories;

  return categories
    .filter((category) => category.name === "KALBIOTIK SB")
    .map((category) => ({ name: category.name }));
}

function productCountLabel(count?: number) {
  if (count === 1) return "1 proizvod";
  return `${count ?? 0} proizvoda`;
}

export function Header({ catalogCategories }: { catalogCategories?: HeaderCategory[] }) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProductsMenuOpen, setIsProductsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { count } = useCart();
  const productsMenuRef = useRef<HTMLDivElement | null>(null);
  const showCategoryNav = pathname === "/";
  const isCheckoutPage = pathname === "/placanje";

  const headerCategories = getHeaderCategories(catalogCategories);
  const featuredHomeCategories = headerCategories.slice(0, 6);
  const totalProductCount = headerCategories.reduce((total, category) => total + (category.count ?? 0), 0);
  const productMenuItems = headerCategories.map((category) => ({
    label: toTitleCase(category.name),
    href: `/proizvodi?category=${encodeURIComponent(category.name)}`,
    count: category.count,
    icon: iconForCategory(category.name),
  }));
  const categoryNavItems = [
    { label: "Akcije", href: "/proizvodi?filter=akcija", icon: BadgePercent, priority: true },
    { label: "Svi proizvodi", href: "/proizvodi", icon: LayoutGrid },
    ...featuredHomeCategories.map((category) => ({
      label: toTitleCase(category.name),
      href: `/proizvodi?category=${encodeURIComponent(category.name)}`,
      icon: iconForCategory(category.name),
    })),
  ];
  const mobileCategoryItems = [
    { label: "Akcije", href: "/proizvodi?filter=akcija", icon: BadgePercent },
    { label: "Svi proizvodi", href: "/proizvodi", icon: LayoutGrid },
    ...headerCategories.map((category) => ({
      label: toTitleCase(category.name),
      href: `/proizvodi?category=${encodeURIComponent(category.name)}`,
      icon: iconForCategory(category.name),
      count: category.count,
    })),
  ];

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchQuery.trim();
    window.location.href = query ? `/proizvodi?q=${encodeURIComponent(query)}` : "/proizvodi";
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!productsMenuRef.current?.contains(event.target as Node)) {
        setIsProductsMenuOpen(false);
      }
    };

    window.addEventListener("mousedown", handlePointerDown);

    return () => window.removeEventListener("mousedown", handlePointerDown);
  }, []);

  if (isCheckoutPage) {
    return (
      <header className="border-b border-[#F0E6D2] bg-[#FDFCF8]">
        <div className="mx-auto flex min-h-[64px] max-w-[1210px] items-center justify-center px-3 py-1.5 md:min-h-[70px] md:px-6">
          <Link href="/" className="flex items-center justify-center" aria-label="Kalitea plus pocetna strana">
            <span className="relative block h-12 w-[170px] overflow-hidden sm:h-14 sm:w-[205px] md:h-[60px] md:w-[235px]">
              <Image
                src="/logo-transparent.png"
                alt="Kalitea plus logo"
                width={240}
                height={137}
                priority
                className="h-full w-full scale-[1.85] object-contain object-center"
              />
            </span>
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-[100] bg-[#FDFCF8]/95 backdrop-blur-xl transition-[box-shadow,border-color,background-color] duration-200 ease-out",
        isScrolled ? "border-b border-[#E7D7B9] shadow-[0_12px_30px_rgba(76,61,43,0.06)]" : "border-b border-[#F0E6D2]"
      )}
    >
      <div
        className={cn(
          "relative z-30 mx-auto flex min-h-[62px] w-full max-w-[1480px] items-center gap-2 bg-[#FDFCF8] px-3 py-1.5 transition-all duration-200 ease-out md:min-h-[68px] md:gap-5 md:px-6 md:py-1 xl:gap-7",
          isScrolled && "md:min-h-[62px] md:py-0.5"
        )}
      >
        <Sheet>
          <SheetTrigger className="inline-grid h-9 w-9 place-items-center border border-[#ECE6DD] bg-[#FDFCF8] text-[#1F2A44] transition duration-200 ease-out hover:bg-[#EEF1E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35 lg:hidden" aria-label="Otvori meni">
            <Menu className="h-4.5 w-4.5" />
          </SheetTrigger>
          <SheetContent side="left" className="z-[200] w-[88vw] max-w-sm overflow-y-auto bg-[#fbfaf6]">
            <SheetTitle className="text-left font-light text-[#1F2A44]">Kalitea plus</SheetTitle>
            <nav className="mt-8 grid gap-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="px-3 py-3 text-sm font-medium text-[#1F2A44] transition duration-200 ease-out hover:bg-[#EEF1E8] hover:text-[#6F8F72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-8 border-t border-[#ECE6DD] pt-5 lg:hidden">
              <p className="px-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#6F8F72]">Kategorije</p>
              <nav className="mt-3 grid gap-1">
                {mobileCategoryItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link key={item.href} href={item.href} className="grid grid-cols-[32px_1fr_auto] items-center gap-3 px-3 py-3 text-sm font-medium text-[#1F2A44] transition duration-200 ease-out hover:bg-[#EEF1E8] hover:text-[#6F8F72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">
                      <Icon className="h-4 w-4 text-[#6F8F72]" />
                      <span>{item.label}</span>
                      {"count" in item && typeof item.count === "number" ? (
                        <span className="text-[10px] font-medium tabular-nums text-[#8A8177]">{item.count}</span>
                      ) : null}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </SheetContent>
        </Sheet>

        <Link href="/" className="absolute left-1/2 flex min-w-0 shrink-0 -translate-x-1/2 items-center sm:static sm:-ml-1 sm:translate-x-0 md:-ml-5 md:min-w-[235px]" aria-label="Kalitea plus početna strana">
          <span className="relative block h-11 w-[128px] overflow-hidden sm:h-14 sm:w-[180px] md:h-[60px] md:w-[235px]">
            <Image
              src="/logo-transparent.png"
              alt="Kalitea plus logo"
              width={240}
              height={137}
              priority
              className="h-full w-full origin-left scale-[1.85] object-contain object-left"
            />
          </span>
        </Link>

        <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1.5 sm:hidden">
          <button
            type="button"
            aria-label="Otvori pretragu"
            className="grid h-9 w-9 place-items-center rounded-[6px] text-[#1F2A44] transition hover:bg-[#EEF1E8]"
            onClick={() => setIsSearchOpen(true)}
          >
            <Search className="h-5 w-5" />
          </button>
          <Link href="/korpa" aria-label={`Korpa, ${count} proizvoda`} className="relative grid h-9 w-9 place-items-center rounded-[6px] bg-[#1F2A44] text-white">
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -right-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#B8892F] px-1 text-[9px]">{count}</span>
          </Link>
        </div>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-5 lg:flex">
          {navItems.map((item) =>
            item.label === "Proizvodi" ? (
              <div key={item.href} ref={productsMenuRef} className="relative">
                <button
                  type="button"
                  aria-expanded={isProductsMenuOpen}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1 whitespace-nowrap px-1 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1F2A44] transition duration-200 ease-out hover:text-[#6F8F72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35",
                    pathname?.startsWith("/proizvodi") && "text-[#6F8F72]"
                  )}
                  onClick={() => setIsProductsMenuOpen((current) => !current)}
                >
                  {item.label}
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200 ease-out", isProductsMenuOpen && "rotate-180")} />
                </button>
                {isProductsMenuOpen ? (
                  <div className="absolute left-1/2 top-full z-[9999] mt-3 max-h-[560px] w-[min(720px,calc(100vw-3rem))] -translate-x-1/2 overflow-y-auto border border-[#E7D7B9] bg-[#FDFCF8] p-4 shadow-[0_24px_64px_rgba(31,42,68,0.14)]">
                    <div className="grid grid-cols-2 gap-2 border-b border-[#ECE6DD] pb-4">
                      <Link
                        href="/proizvodi"
                        className="flex items-center gap-3 bg-[#1F2A44] px-4 py-3.5 text-white transition hover:bg-[#293750]"
                        onClick={() => setIsProductsMenuOpen(false)}
                      >
                        <LayoutGrid className="h-4 w-4 text-[#D3A54A]" />
                        <span>
                          <span className="block text-[11px] font-semibold uppercase tracking-[0.14em]">Svi proizvodi</span>
                          <span className="mt-1 block text-[10px] text-white/65">
                            {totalProductCount > 0 ? productCountLabel(totalProductCount) : "Pregled kataloga"}
                          </span>
                        </span>
                      </Link>
                      <Link
                        href="/proizvodi?filter=akcija"
                        className="flex items-center gap-3 border border-[#E7D7B9] bg-[#FBF8F4] px-4 py-3.5 text-[#1F2A44] transition hover:bg-[#EEF1E8]"
                        onClick={() => setIsProductsMenuOpen(false)}
                      >
                        <BadgePercent className="h-4 w-4 text-[#B8892F]" />
                        <span>
                          <span className="block text-[11px] font-semibold uppercase tracking-[0.14em]">Akcije</span>
                          <span className="mt-1 block text-[10px] text-[#8A8177]">Izdvojena ponuda</span>
                        </span>
                      </Link>
                    </div>
                    <p className="px-2 pb-2 pt-4 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#6F8F72]">
                      Aktivne kategorije
                    </p>
                    <div className="grid gap-1 sm:grid-cols-2">
                      {productMenuItems.map((menuItem) => {
                        const Icon = menuItem.icon;

                        return (
                        <Link
                          key={menuItem.href}
                          href={menuItem.href}
                          className="grid cursor-pointer grid-cols-[32px_1fr_auto] items-center gap-3 px-3 py-3 text-[#1F2A44] transition hover:bg-[#EEF1E8]"
                          onClick={() => setIsProductsMenuOpen(false)}
                        >
                          <span className="grid h-8 w-8 place-items-center bg-[#EEF1E8] text-[#6F8F72]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="text-[11px] font-semibold uppercase tracking-[0.12em]">{menuItem.label}</span>
                          <span className="text-[10px] tabular-nums text-[#8A8177]">
                            {typeof menuItem.count === "number" ? productCountLabel(menuItem.count) : "Pogledaj"}
                          </span>
                        </Link>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1 whitespace-nowrap px-1 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1F2A44] transition duration-200 ease-out hover:text-[#6F8F72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35",
                  pathname === item.href && "text-[#6F8F72]"
                )}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="ml-auto hidden shrink-0 items-center gap-2.5 sm:flex">
          <Link href="/kontakt" aria-label="Pitaj farmaceuta" title="Pitaj farmaceuta" className="relative hidden h-9 w-9 shrink-0 text-[#B8892F] opacity-85 transition duration-200 ease-out hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8892F]/35 sm:block">
            <span className="absolute left-1/2 top-1.5 h-6 w-2 -translate-x-1/2 rounded-[3px] bg-current" />
            <span className="absolute left-1.5 top-1/2 h-2 w-6 -translate-y-1/2 rounded-[3px] bg-current" />
          </Link>
          <button
            type="button"
            aria-label="Otvori pretragu"
            title="Pretraga"
            className="grid h-9 w-9 place-items-center rounded-full text-[#1F2A44] transition duration-200 ease-out hover:bg-[#EEF1E8] hover:text-[#6F8F72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35"
            onClick={() => setIsSearchOpen(true)}
          >
            <Search className="h-5 w-5" />
          </button>
          <Link href="/korpa" aria-label={`Korpa, ${count} proizvoda`} className="relative inline-flex h-9 w-9 items-center justify-center gap-2 rounded-[6px] bg-[#1F2A44] text-xs font-semibold text-white shadow-[0_10px_24px_rgba(31,42,68,0.12)] transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#24324A] hover:shadow-[0_14px_30px_rgba(31,42,68,0.16)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8892F]/35 sm:w-auto sm:px-3.5">
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Korpa</span>
            <span className="absolute -right-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#B8892F] px-1 text-[9px] text-white sm:static sm:h-5 sm:min-w-5 sm:text-[11px]">{count}</span>
          </Link>
        </div>
      </div>

      {showCategoryNav ? (
        <div className="relative z-10 hidden border-t border-[#ECE6DD]/55 md:block">
          <CategorySegmentedNav items={categoryNavItems} />
        </div>
      ) : null}

      {isSearchOpen ? (
        <div className="fixed inset-0 z-[500] bg-black/35" role="dialog" aria-modal="true" aria-label="Pretraga">
          <div className="border-b border-[#ECE6DD] bg-[#FDFCF8] px-5 py-8 shadow-[0_24px_80px_rgba(31,42,68,0.18)] md:px-8 md:py-12">
            <div className="mx-auto max-w-[1180px]">
              <div className="flex items-center justify-between gap-4">
                <form onSubmit={submitSearch} className="flex min-w-0 flex-1 items-center gap-4">
                  <Search className="h-6 w-6 shrink-0 text-[#1F2A44]" />
                  <input
                    autoFocus
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Pretraži proizvode"
                    className="h-12 min-w-0 flex-1 bg-transparent text-xl font-medium text-[#1F2A44] outline-none placeholder:text-[#8A8177] md:text-2xl"
                  />
                </form>
                <button
                  type="button"
                  aria-label="Zatvori pretragu"
                  className="grid h-10 w-10 place-items-center text-[#1F2A44] transition hover:bg-[#EEF1E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35"
                  onClick={() => setIsSearchOpen(false)}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-10 border-t border-[#D7C9B7] pt-6">
                <p className="text-base font-semibold text-[#1F2A44]">Popularne pretrage</p>
                <nav className="mt-6 grid gap-5 text-sm font-medium uppercase tracking-[0.08em] text-[#1F2A44]">
                  {["Probiotik", "Vitamin C", "Magnezijum", "Bebe", "Kosa"].map((item) => (
                    <Link key={item} href={`/proizvodi?q=${encodeURIComponent(item)}`} onClick={() => setIsSearchOpen(false)} className="w-fit transition hover:text-[#6F8F72]">
                      {item}
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

export function TrustStrip() {
  return (
    <section className="border-y border-[#E7D7B9]/70 bg-[#FBF8F4] text-[#1F2A44]" aria-label="Poverenje i usluge">
      <div className="mx-auto flex h-8 max-w-[1480px] items-center gap-7 overflow-x-auto px-3 text-[9.5px] font-medium md:justify-center md:gap-24 md:px-6 md:text-[10px] xl:gap-36">
        {trustItems.map((item) => {
          const Icon = item.icon;

          return (
            <span key={item.label} className="flex shrink-0 items-center gap-1.5 whitespace-nowrap">
              <Icon className="h-3.5 w-3.5 text-[#B8892F]" />
              {item.label}
            </span>
          );
        })}
      </div>
    </section>
  );
}
