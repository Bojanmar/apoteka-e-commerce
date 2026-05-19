import Link from "next/link";
import { Search, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { ConceptCartLink } from "@/components/concept-2/concept-cart-link";
import { ConceptCartProvider } from "@/components/concept-2/concept-cart-context";

const navItems = [
  { label: "Akcije", href: "/concept-2/proizvodi?category=AKCIJE" },
  { label: "Zdravlje", href: "/concept-2/proizvodi?category=ZDRAVLJE" },
  { label: "Apoteka", href: "/concept-2/proizvodi?category=APOTEKA" },
  { label: "Mame i bebe", href: "/concept-2/proizvodi?category=MAME%20I%20BEBE" },
  { label: "Aparati", href: "/concept-2/proizvodi?category=MEDICINSKA%20OPREMA%20I%20APARATI" },
];

export function ConceptShell({ children }: { children: ReactNode }) {
  return (
    <ConceptCartProvider>
      <div className="min-h-screen bg-[#f8f7f3] text-[#171717]">
        <ConceptHeader />
        <main>{children}</main>
        <ConceptFooter />
      </div>
    </ConceptCartProvider>
  );
}

function ConceptHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-[#f8f7f3]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between px-5 text-[11px] uppercase tracking-[0.22em] md:h-20 md:px-10">
        <Link href="/concept-2" className="font-medium tracking-[0.34em] text-black">
          Apoteka Supplement
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-black/68 transition duration-200 hover:text-black">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 md:gap-6">
          <Link href="/concept-2/proizvodi" className="hidden text-black/68 transition duration-200 hover:text-black sm:inline">
            Pretraga
          </Link>
          <Search className="h-4 w-4 sm:hidden" aria-hidden="true" />
          <UserRound className="hidden h-4 w-4 text-black/70 sm:block" aria-hidden="true" />
          <ConceptCartLink />
        </div>
      </div>
    </header>
  );
}

function ConceptFooter() {
  return (
    <footer className="border-t border-black/10 bg-[#f8f7f3] px-5 py-12 md:px-10 md:py-16">
      <div className="mx-auto grid max-w-[1680px] gap-10 text-sm text-black/60 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="text-[12px] uppercase tracking-[0.32em] text-black">Apoteka Supplement</p>
          <p className="mt-5 max-w-md leading-7">
            Mirnija digitalna apoteka za pažljivo birane suplemente, probiotike, vitamine i svakodnevnu kućnu rutinu.
          </p>
          <p className="mt-5 text-xs leading-6 text-black/45">
            Informacije na sajtu nisu zamena za savet lekara ili farmaceuta.
          </p>
        </div>
        <FooterColumn title="Kupovina" links={["Akcije", "Zdravlje", "Apoteka", "Kratki rokovi"]} />
        <FooterColumn title="Usluga" links={["Dostava", "Plaćanje", "Povrat", "Kontakt"]} />
        <FooterColumn title="Saveti" links={["Rutine", "Saveti farmaceuta", "Vodiči za negu", "Odgovorna upotreba"]} />
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.28em] text-black">{title}</p>
      <div className="mt-5 grid gap-3">
        {links.map((link) => (
          <Link key={link} href="/concept-2/proizvodi" className="transition duration-200 hover:text-black">
            {link}
          </Link>
        ))}
      </div>
    </div>
  );
}
