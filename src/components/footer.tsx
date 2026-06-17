import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, Hash, LockKeyhole, Mail, MapPin, Phone } from "lucide-react";
import { PaymentBrandLogos } from "@/components/payment-brand-logos";
import { getMerchantInfo } from "@/lib/merchant-info";

const shoppingLinks = [
  { label: "Svi proizvodi", href: "/proizvodi" },
  { label: "Kalbiotik SB", href: "/kalbiotik-probiotik" },
  { label: "Dostava i plaćanje", href: "/dostava-i-placanje" },
  { label: "Uslovi kupovine", href: "/uslovi-kupovine" },
];

const informationLinks = [
  { label: "Zdravstveni saveti", href: "/blog" },
  { label: "Reklamacije", href: "/reklamacije-i-povracaj" },
  { label: "Odustanak od kupovine", href: "/obrazac-za-odustanak" },
  { label: "Politika privatnosti", href: "/politika-privatnosti" },
];

export function Footer() {
  const merchant = getMerchantInfo();

  return (
    <footer className="border-t border-[#E7D7B9] bg-[radial-gradient(circle_at_85%_0%,rgba(184,137,47,0.07),transparent_34%),linear-gradient(180deg,#FDFCF8_0%,#FBF8F3_100%)]">
      <div className="mx-auto grid max-w-[1480px] gap-8 px-4 py-9 md:px-6 md:py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="max-w-xl">
          <span className="block h-16 w-[210px] overflow-hidden">
            <Image src="/logo-transparent.png" alt="Kalitea plus logo" width={240} height={137} className="h-full w-full object-contain object-left" />
          </span>
          <p className="mt-4 max-w-lg text-sm leading-7 text-[#586173]">
            Jasne informacije, sigurna porudžbina i podrška farmaceuta kada vam je potrebna.
          </p>
          <Link
            href="/kontakt"
            className="mt-6 inline-flex items-center gap-3 bg-[#1F2A44] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#293750]"
          >
            Pitajte farmaceuta
            <ArrowUpRight className="h-4 w-4 text-[#D3A54A]" />
          </Link>
        </div>

        <div className="grid gap-7 border-t border-[#E7D7B9] pt-7 sm:grid-cols-2 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6F8F72]">Kontakt</p>
            <div className="mt-4 grid gap-3.5 text-[15px] leading-6 text-[#586173]">
              <span className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#B8892F]" />
                Košut Lajoša 14a, Nova Crnja
              </span>
              <a href="tel:+38123815105" className="flex items-center gap-3.5 transition hover:text-[#1F2A44]">
                <Phone className="h-4.5 w-4.5 text-[#B8892F]" />
                +381 23 815 105
              </a>
              <a href="mailto:apotekaronline@gmail.com" className="flex items-center gap-3.5 transition hover:text-[#1F2A44]">
                <Mail className="h-4.5 w-4.5 text-[#B8892F]" />
                apotekaronline@gmail.com
              </a>
              <div className="mt-1 grid gap-2 border-t border-[#E7D7B9] pt-3 text-xs leading-5 text-[#6D665B]">
                <span className="flex items-start gap-2.5">
                  <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B8892F]" />
                  <strong className="font-medium text-[#1F2A44]">{merchant.legalName}</strong>
                </span>
                <span className="flex items-center gap-2.5">
                  <Hash className="h-3.5 w-3.5 shrink-0 text-[#B8892F]" />
                  PIB: {merchant.pib}
                </span>
                <span className="flex items-center gap-2.5">
                  <Hash className="h-3.5 w-3.5 shrink-0 text-[#B8892F]" />
                  Matični broj: {merchant.registrationNumber}
                </span>
              </div>
          </div>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6F8F72]">Korisne informacije</p>
            <nav className="mt-4 grid gap-3 text-sm text-[#586173]" aria-label="Korisne informacije">
              {informationLinks.map((item) => (
                <Link key={item.href} href={item.href} className="transition hover:text-[#1F2A44]">
                  {item.label}
                </Link>
              ))}
            </nav>
            <p className="mt-5 max-w-xs text-xs leading-5 text-[#7A746B]">
              Informacije na sajtu nisu zamena za savet lekara ili farmaceuta.
            </p>
          </div>
        </div>
      </div>

      <div className="border-y border-[#E7D7B9]/80 bg-[#FDFCF8]/65">
        <div className="mx-auto grid max-w-[1480px] gap-4 px-4 py-3 md:grid-cols-[1fr_auto] md:items-center md:px-6">
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-[#586173]" aria-label="Footer navigacija">
            {shoppingLinks.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-[#1F2A44]">
                {item.label}
              </Link>
            ))}
          </nav>
          <PaymentBrandLogos className="justify-start md:justify-end" />
        </div>
      </div>

      <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-3 px-4 py-1.5 text-[11px] leading-4 text-[#7A746B] md:px-6">
        <p>
          Sajt i web shop izradio{" "}
          <a href="https://www.fivetries.com" target="_blank" rel="noreferrer" className="font-medium text-[#1F2A44] transition hover:text-[#B8892F]">
            www.fivetries.com
          </a>
        </p>
        <Link
          href="/admin"
          aria-label="Admin pristup"
          title="Admin pristup"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#ECE6DD] bg-[#FDFCF8]/80 text-[#B8892F] transition hover:border-[#B8892F] hover:text-[#1F2A44]"
        >
          <LockKeyhole className="h-3.5 w-3.5" />
        </Link>
      </div>
    </footer>
  );
}
