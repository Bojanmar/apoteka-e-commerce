"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, CreditCard, Menu, ShieldCheck, ShoppingBag, Truck, UsersRound } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Proizvodi", href: "/proizvodi" },
  { label: "Saveti", href: "/blog" },
  { label: "Kontakt", href: "/kontakt" },
];

const productMenuItems = [
  { label: "Svi proizvodi", href: "/proizvodi" },
  { label: "Akcije", href: "/proizvodi?filter=akcija" },
  { label: "Popularno", href: "/proizvodi?filter=popularno" },
  { label: "Vitamini i suplementi", href: "/proizvodi?category=Vitamini%20i%20suplementi" },
  { label: "Dermokozmetika", href: "/proizvodi?category=Dermokozmetika" },
  { label: "Bebi program", href: "/proizvodi?category=Bebi%20program" },
  { label: "Medicinska sredstva", href: "/proizvodi?category=Medicinska%20sredstva" },
];

const trustItems = [
  { label: "Licencirana online apoteka", icon: ShieldCheck },
  { label: "Brza i sigurna dostava", icon: Truck },
  { label: "Stručni tim farmaceuta", icon: UsersRound },
  { label: "Sigurno plaćanje", icon: CreditCard },
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white/95 backdrop-blur-xl transition-[box-shadow,border-color,background-color] duration-200 ease-out",
        isScrolled ? "border-b border-emerald-950/10 shadow-[0_12px_34px_rgba(15,54,44,0.08)]" : "border-b border-emerald-950/[0.06]"
      )}
    >
      <div
        className={cn(
          "relative mx-auto flex min-h-[58px] max-w-[1480px] items-center gap-3 bg-white px-3 py-1.5 transition-all duration-200 ease-out md:min-h-[66px] md:gap-4 md:px-6 md:py-2 xl:gap-5",
          isScrolled && "md:min-h-[58px] md:py-1.5"
        )}
      >
        <Sheet>
          <SheetTrigger className="inline-grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white transition duration-200 ease-out hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35 lg:hidden" aria-label="Otvori meni">
            <Menu className="h-4.5 w-4.5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-[88vw] max-w-sm bg-[#fbfaf6]">
            <SheetTitle className="text-left">Apotekar</SheetTitle>
            <nav className="mt-8 grid gap-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-2xl px-3 py-3 text-sm font-medium text-slate-700 transition duration-200 ease-out hover:bg-white hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
                  {item.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5 md:min-w-[168px]">
          <span className="relative grid h-8 w-8 place-items-center rounded-[10px] bg-emerald-50">
            <span className="absolute h-5.5 w-2.5 rounded-md bg-emerald-600" />
            <span className="absolute h-2.5 w-5.5 rounded-md bg-emerald-600" />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-[15px] font-bold tracking-tight text-slate-950">Apotekar</span>
            <span className="block text-[11px] font-medium text-emerald-700/90">digitalna apoteka</span>
          </span>
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 lg:flex">
          {navItems.map((item) =>
            item.label === "Proizvodi" ? (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium text-slate-600 transition duration-200 ease-out hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35",
                    pathname === item.href && "bg-emerald-50 text-emerald-800"
                  )}
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute left-1/2 top-full z-50 mt-2 w-64 -translate-x-1/2 rounded-2xl border border-emerald-950/10 bg-white p-2 opacity-0 shadow-[0_22px_60px_rgba(15,54,44,0.12)] transition duration-200 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {productMenuItems.map((menuItem) => (
                    <Link
                      key={menuItem.href}
                      href={menuItem.href}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-800"
                    >
                      {menuItem.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium text-slate-600 transition duration-200 ease-out hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35",
                  pathname === item.href && "bg-emerald-50 text-emerald-800"
                )}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <Link href="/korpa" className="relative inline-flex h-9 items-center justify-center gap-2 rounded-full bg-slate-950 px-3.5 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(15,23,42,0.12)] transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-[0_14px_30px_rgba(6,78,59,0.16)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Korpa</span>
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-emerald-600 px-1 text-[11px] text-white">{count}</span>
          </Link>
        </div>
      </div>

      <div className="bg-[#fbfcfa] text-slate-500">
        <div className="mx-auto flex h-7 max-w-[1480px] items-center gap-5 overflow-x-auto px-3 text-[10px] font-medium md:h-8 md:justify-center md:gap-24 md:px-6 md:text-[10.5px] xl:gap-36">
          {trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <span key={item.label} className="flex shrink-0 items-center gap-1.5 whitespace-nowrap">
                <Icon className="h-3.5 w-3.5 text-emerald-700/80" />
                {item.label}
              </span>
            );
          })}
        </div>
      </div>
    </header>
  );
}
