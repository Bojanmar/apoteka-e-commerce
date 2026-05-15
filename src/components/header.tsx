"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, CreditCard, Menu, Search, ShieldCheck, ShoppingBag, Truck, UserRound, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Proizvodi", href: "/proizvodi" },
  { label: "Saveti", href: "/blog" },
  { label: "O apoteci", href: "/o-nama" },
  { label: "Lokacije", href: "/kontakt" },
  { label: "Kontakt", href: "/kontakt" },
];

const trustItems = [
  { label: "Licencirana apoteka", icon: ShieldCheck },
  { label: "Brza i sigurna dostava", icon: Truck },
  { label: "Stručni tim farmaceuta", icon: UsersRound },
  { label: "Sigurno plaćanje", icon: CreditCard },
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-emerald-950/10 bg-white/95 backdrop-blur-xl transition-[box-shadow,border-color,background-color] duration-200 ease-out",
        isScrolled && "border-emerald-950/15 shadow-[0_10px_30px_rgba(15,54,44,0.08)]"
      )}
    >
      <div
        className={cn(
          "mx-auto flex min-h-[64px] max-w-[1480px] items-center gap-4 bg-white px-4 py-2 transition-all duration-200 ease-out md:px-6",
          isScrolled && "min-h-[56px] py-1"
        )}
      >
        <Sheet>
          <SheetTrigger className="inline-grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white transition duration-200 ease-out hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35 lg:hidden" aria-label="Otvori meni">
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-[88vw] max-w-sm bg-[#fbfaf6]">
            <SheetTitle className="text-left">Apotekar</SheetTitle>
            <MobileSearch />
            <nav className="mt-8 grid gap-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-2xl px-3 py-3 text-sm font-medium text-slate-700 transition duration-200 ease-out hover:bg-white hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
                  {item.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        <Link href="/" className="flex min-w-[184px] shrink-0 items-center gap-3">
          <span className="relative grid h-9 w-9 place-items-center rounded-[11px] bg-emerald-50">
            <span className="absolute h-6 w-2.5 rounded-md bg-emerald-600" />
            <span className="absolute h-2.5 w-6 rounded-md bg-emerald-600" />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-base font-bold tracking-tight text-slate-950">Apotekar</span>
            <span className="block text-xs font-medium text-emerald-700">digitalna apoteka</span>
          </span>
        </Link>

        <form className="ml-auto hidden h-10 min-w-[340px] flex-1 max-w-[680px] items-center rounded-full border border-slate-200 bg-white pl-4 shadow-[0_12px_35px_rgba(15,54,44,0.05)] lg:flex">
          <Search className="h-5 w-5 text-emerald-700" aria-hidden="true" />
          <Input
            className="h-full min-w-0 flex-1 border-0 bg-transparent px-4 text-xs shadow-none placeholder:text-slate-400 focus-visible:ring-0"
            placeholder="Pretražite proizvode, brendove, kategorije..."
            aria-label="Pretraga proizvoda"
          />
          <Button className="mr-1 h-8 rounded-full bg-emerald-700 px-7 text-xs text-white transition duration-200 ease-out hover:scale-[1.02] hover:bg-emerald-800 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-emerald-600/35">
            Traži
          </Button>
        </form>

        <div className="flex items-center gap-2">
          <Link href="/proizvodi" className="hidden items-center gap-2 rounded-full px-2 py-1.5 text-left text-[11px] text-slate-500 transition duration-200 ease-out hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35 md:flex">
            <UserRound className="h-5 w-5 text-slate-700" />
            <span>
              <span className="block font-semibold text-slate-950">Nalog</span>
              <span className="whitespace-nowrap">Prijavite se</span>
            </span>
          </Link>
          <Link href="/korpa" className="relative inline-flex h-9 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-950 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-slate-50 hover:shadow-sm active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35">
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Korpa</span>
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-emerald-700 px-1 text-[11px] text-white">0</span>
          </Link>
        </div>
      </div>

      <div className={cn("border-t border-emerald-950/10 bg-white transition-all duration-200 ease-out", isScrolled && "border-emerald-950/5")}>
        <div className="mx-auto flex max-w-[1480px] items-center gap-4 overflow-x-auto bg-white px-4 py-1.5 text-[10px] font-semibold text-slate-950 md:h-9 md:px-6 md:py-0">
          <nav className="flex shrink-0 items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold text-slate-700 transition duration-200 ease-out hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35",
                  pathname === item.href && "bg-emerald-50 text-emerald-800"
                )}
              >
                {item.label}
                {item.label === "Proizvodi" ? <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 ease-out" /> : null}
              </Link>
            ))}
          </nav>

          <div className="ml-auto hidden items-center gap-7 xl:flex">
            {trustItems.map((item) => {
              const Icon = item.icon;

              return (
                <span key={item.label} className="flex shrink-0 items-center gap-2 text-slate-600">
                  <Icon className="h-4 w-4 text-emerald-700" />
                  {item.label}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileSearch() {
  return (
    <form className="mt-6 flex h-12 items-center rounded-full border border-slate-200 bg-white pl-4">
      <Search className="h-5 w-5 text-emerald-700" aria-hidden="true" />
      <Input
        className="h-full min-w-0 flex-1 border-0 bg-transparent px-3 text-sm shadow-none placeholder:text-slate-400 focus-visible:ring-0"
        placeholder="Pretražite proizvode..."
        aria-label="Mobilna pretraga"
      />
      <Button className="mr-1.5 rounded-full bg-emerald-700 px-4 text-white transition duration-200 ease-out hover:scale-[1.02] hover:bg-emerald-800 active:scale-[0.98]">
        Traži
      </Button>
    </form>
  );
}
