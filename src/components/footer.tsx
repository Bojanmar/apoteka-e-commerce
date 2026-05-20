import Link from "next/link";
import Image from "next/image";
import { LockKeyhole, Mail, MapPin, Phone } from "lucide-react";
import { categories } from "@/data/categories";

function toTitleCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function Footer() {
  return (
    <footer className="border-t border-[#F1EEE7] bg-[radial-gradient(circle_at_85%_0%,rgba(111,143,114,0.055),transparent_34%),linear-gradient(180deg,#FDFCF8_0%,#FBF8F3_100%)]">
      <div className="mx-auto grid max-w-[1480px] gap-6 px-4 py-8 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-10 md:px-6 md:py-12">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-2xl bg-[#FDFCF8]/70 shadow-[0_10px_24px_rgba(31,42,68,0.04)] md:bg-transparent md:shadow-none">
              <Image src="/logo.jpg" alt="Apotekar logo" width={42} height={42} className="h-10 w-10 object-contain" />
            </span>
            <div>
              <p className="font-semibold text-[#1F2A44]">Apotekar Online</p>
              <p className="text-sm text-[#6D665B]">Premium digitalna apoteka</p>
            </div>
          </div>
          <p className="mt-5 hidden max-w-sm text-sm leading-7 text-[#586173] md:block">
            Pregledna online kupovina apotekarskih proizvoda uz jasne informacije, sigurnu porudzbinu i podrsku farmaceuta.
          </p>
          <div className="mt-6 grid gap-0 overflow-hidden rounded-[18px] border border-[#ECE6DD]/85 bg-[#FDFCF8]/72 text-sm text-[#586173] shadow-[0_12px_30px_rgba(31,42,68,0.035)] md:hidden">
            <span className="flex items-center gap-3 border-b border-[#ECE6DD]/80 px-4 py-3"><Phone className="h-4 w-4 text-[#6F8F72]" /> +381 23 815 105</span>
            <span className="flex items-center gap-3 px-4 py-3"><Mail className="h-4 w-4 text-[#6F8F72]" /> kalitea.online@gmail.com</span>
          </div>
        </div>

        <div className="hidden md:block">
          <p className="font-semibold text-[#1F2A44]">Kupovina</p>
          <div className="mt-4 grid gap-3 text-sm text-[#586173]">
            <Link href="/proizvodi">Svi proizvodi</Link>
            <Link href="/korpa">Korpa</Link>
            <Link href="/placanje">Placanje</Link>
            <Link href="/blog">Zdravstveni saveti</Link>
          </div>
        </div>

        <div className="hidden md:block">
          <p className="font-semibold text-[#1F2A44]">Kategorije</p>
          <div className="mt-4 grid gap-3 text-sm text-[#586173]">
            {categories.slice(0, 4).map((category) => (
              <Link key={category.id} href={`/proizvodi?category=${encodeURIComponent(category.name)}`}>
                {toTitleCase(category.name)}
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden md:block">
          <p className="font-semibold text-[#1F2A44]">Kontakt</p>
          <div className="mt-4 grid gap-3 text-sm text-[#586173]">
            <span className="flex gap-2"><MapPin className="h-4 w-4 text-[#6F8F72]" /> Košut Lajoša 14a, Nova Crnja</span>
            <span className="flex gap-2"><Phone className="h-4 w-4 text-[#6F8F72]" /> +381 23 815 105</span>
            <span className="flex gap-2"><Mail className="h-4 w-4 text-[#6F8F72]" /> kalitea.online@gmail.com</span>
          </div>
        </div>
      </div>
      <div className="border-t border-[#F1EEE7] px-5 py-4 text-[11px] leading-5 text-[#7A746B] md:px-4 md:py-5 md:text-xs">
        <div className="mx-auto flex max-w-[1480px] items-center justify-center gap-3 md:justify-between">
          <p className="text-center md:text-left">Informacije na sajtu nisu zamena za savet lekara ili farmaceuta.</p>
          <Link
            href="/admin"
            aria-label="Admin pristup"
            title="Admin pristup"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#ECE6DD] bg-[#FDFCF8]/80 text-[#6F8F72] transition hover:border-[#6F8F72] hover:text-[#1F2A44] md:inline-flex"
          >
            <LockKeyhole className="h-3.5 w-3.5" />
          </Link>
        </div>
        <Link href="/admin" className="mx-auto mt-3 inline-flex items-center gap-2 text-[#1F2A44] underline-offset-4 hover:underline md:hidden">
          <LockKeyhole className="h-3.5 w-3.5 text-[#6F8F72]" />
          Admin
        </Link>
      </div>
    </footer>
  );
}
