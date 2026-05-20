"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, CreditCard, LayoutGrid, Menu, ShieldCheck, ShoppingBag, Truck, UsersRound } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { categories } from "@/data/categories";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Proizvodi", href: "/proizvodi" },
  { label: "Saveti", href: "/blog" },
  { label: "Kontakt", href: "/kontakt" },
];

function toTitleCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

const productMenuItems = [
  { label: "Svi proizvodi", href: "/proizvodi" },
  { label: "Akcije", href: "/proizvodi?filter=akcija" },
  ...categories
    .filter((category) => category.name !== "AKCIJE")
    .map((category) => ({
    label: toTitleCase(category.name),
    href: `/proizvodi?category=${encodeURIComponent(category.name)}`,
  })),
];

const trustItems = [
  { label: "Licencirana online apoteka", icon: ShieldCheck },
  { label: "Brza i sigurna dostava", icon: Truck },
  { label: "Stručni tim farmaceuta", icon: UsersRound },
  { label: "Sigurno plaćanje", icon: CreditCard },
];

const categoryNavItems = [
  { label: "Svi proizvodi", href: "/proizvodi", icon: LayoutGrid },
  { label: "Akcije", href: "/proizvodi?filter=akcija", icon: categories[0]?.icon ?? LayoutGrid },
  ...categories
    .filter((category) => category.name !== "AKCIJE")
    .map((category) => ({
      label: toTitleCase(category.name),
      href: `/proizvodi?category=${encodeURIComponent(category.name)}`,
      icon: category.icon,
    })),
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProductsMenuOpen, setIsProductsMenuOpen] = useState(false);
  const { count } = useCart();
  const productsMenuRef = useRef<HTMLDivElement | null>(null);
  const showCategoryNav = pathname === "/";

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

  return (
    <header
      className={cn(
        "sticky top-0 z-[100] bg-[#FDFCF8]/95 backdrop-blur-xl transition-[box-shadow,border-color,background-color] duration-200 ease-out",
        isScrolled ? "border-b border-[#F1EEE7] shadow-[0_12px_30px_rgba(76,61,43,0.06)]" : "border-b border-[#F5F2EB]"
      )}
    >
      <div
        className={cn(
          "relative mx-auto flex min-h-[56px] max-w-[1480px] items-center gap-3 bg-[#FDFCF8] px-3 py-1.5 transition-all duration-200 ease-out md:min-h-[60px] md:gap-5 md:px-6 xl:gap-7",
          isScrolled && "md:min-h-[56px] md:py-1"
        )}
      >
        <Sheet>
          <SheetTrigger className="inline-grid h-9 w-9 place-items-center border border-[#ECE6DD] bg-[#FDFCF8] text-[#1F2A44] transition duration-200 ease-out hover:bg-[#EEF1E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35 lg:hidden" aria-label="Otvori meni">
            <Menu className="h-4.5 w-4.5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-[88vw] max-w-sm bg-[#fbfaf6]">
            <SheetTitle className="text-left font-light text-[#1F2A44]">Apotekar</SheetTitle>
            <nav className="mt-8 grid gap-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="px-3 py-3 text-sm font-medium text-[#1F2A44] transition duration-200 ease-out hover:bg-[#EEF1E8] hover:text-[#6F8F72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">
                  {item.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-3 md:min-w-[184px]">
          <span className="grid h-10 w-10 place-items-center overflow-hidden">
            <Image
              src="/logo.jpg"
              alt="Apotekar logo"
              width={40}
              height={40}
              priority
              className="h-10 w-10 object-contain"
            />
          </span>
          <span className="hidden leading-[1.05] sm:block">
            <span className="block text-[15px] font-semibold text-[#1F2A44]">Apotekar</span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6F8F72]">Vaša apoteka</span>
          </span>
        </Link>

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
                  <div className="absolute left-1/2 top-full z-[9999] mt-3 w-[300px] -translate-x-1/2 border border-[#ECE6DD] bg-[#FDFCF8] p-4 shadow-[0_24px_64px_rgba(31,42,68,0.16)]">
                    <div className="grid gap-2">
                      {productMenuItems.map((menuItem, index) => (
                        <Link
                          key={menuItem.href}
                          href={menuItem.href}
                          className="grid cursor-pointer grid-cols-[44px_1fr] items-center px-2 py-2 text-[12px] uppercase tracking-[0.12em] text-[#1F2A44] transition hover:bg-[#FBF8F4]"
                          onClick={() => setIsProductsMenuOpen(false)}
                        >
                          <span className="text-[11px] tracking-[0.18em] text-[#1F2A44]">|{String(index + 1).padStart(2, "0")}|</span>
                          <span className="font-medium">{menuItem.label}</span>
                        </Link>
                      ))}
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

        <div className="ml-auto flex shrink-0 items-center gap-2.5">
          <Link href="/kontakt" aria-label="Pitaj farmaceuta" title="Pitaj farmaceuta" className="relative hidden h-9 w-9 shrink-0 text-[#6F8F72] opacity-85 transition duration-200 ease-out hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35 sm:block">
            <span className="absolute left-1/2 top-1.5 h-6 w-2 -translate-x-1/2 rounded-[3px] bg-current" />
            <span className="absolute left-1.5 top-1/2 h-2 w-6 -translate-y-1/2 rounded-[3px] bg-current" />
          </Link>
          <Link href="/korpa" className="relative inline-flex h-9 items-center justify-center gap-2 rounded-full bg-[#1F2A44] px-3.5 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(31,42,68,0.12)] transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#24324A] hover:shadow-[0_14px_30px_rgba(31,42,68,0.16)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/35">
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Korpa</span>
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#6F8F72] px-1 text-[11px] text-white">{count}</span>
          </Link>
        </div>
      </div>

      {showCategoryNav ? (
        <div className="border-t border-[#ECE6DD]/55 bg-[#FBF8F4] px-3 py-3 md:px-6">
          <nav aria-label="Kategorije" className="mx-auto grid w-full max-w-[1480px] grid-cols-2 rounded-[18px] border border-[rgba(31,42,68,0.08)] bg-[#FDFCF8] p-2 text-[12px] font-medium leading-tight tracking-[0.04em] text-[#1F2A44] shadow-[0_12px_35px_rgba(31,42,68,0.06)] sm:grid-cols-4 lg:grid-cols-8">
            {categoryNavItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = index === 0;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group/category relative flex min-h-[62px] min-w-0 items-center justify-center gap-2.5 rounded-[14px] px-3 text-center text-[#1F2A44] transition-all duration-200 ease-out hover:bg-[rgba(111,143,114,0.06)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F8F72]/30 lg:min-h-[64px] lg:rounded-none lg:px-4",
                    index > 0 && "lg:border-l lg:border-[rgba(31,42,68,0.08)]",
                    isActive && "bg-[#1F2A44] text-white shadow-[0_10px_28px_rgba(31,42,68,0.22)] hover:bg-[#1F2A44] hover:shadow-[0_12px_32px_rgba(31,42,68,0.26)] lg:rounded-[14px] lg:border-l-0"
                  )}
                >
                  <span className={cn("grid h-9 w-9 shrink-0 place-items-center text-[#6F8F72] transition duration-200 ease-out", isActive && "rounded-full bg-[rgba(111,143,114,0.18)]")}>
                    <Icon className="h-5 w-5 stroke-[1.55]" />
                  </span>
                  <span className="min-w-0 text-balance">{item.label}</span>
                  {isActive ? <span className="absolute bottom-1.5 left-1/2 h-0.5 w-[42px] -translate-x-1/2 rounded-full bg-[#6F8F72]" /> : null}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function TrustStrip() {
  return (
    <section className="border-y border-[#ECE6DD]/70 bg-[#FBF8F4] text-[#1F2A44]" aria-label="Poverenje i usluge">
      <div className="mx-auto flex h-11 max-w-[1480px] items-center gap-7 overflow-x-auto px-3 text-[10px] font-medium md:justify-center md:gap-24 md:px-6 md:text-[10.5px] xl:gap-36">
        {trustItems.map((item) => {
          const Icon = item.icon;

          return (
            <span key={item.label} className="flex shrink-0 items-center gap-1.5 whitespace-nowrap">
              <Icon className="h-3.5 w-3.5 text-[#6F8F72]" />
              {item.label}
            </span>
          );
        })}
      </div>
    </section>
  );
}
