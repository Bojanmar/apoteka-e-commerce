import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { categories } from "@/data/categories";

function toTitleCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function Footer() {
  return (
    <footer className="border-t border-[#F1EEE7] bg-[linear-gradient(180deg,#FDFCF8_0%,#FBF8F3_100%)]">
      <div className="mx-auto grid max-w-[1480px] gap-6 px-4 py-6 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-10 md:px-6 md:py-12">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-2xl">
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
          <div className="mt-5 grid gap-3 text-sm text-[#586173] md:hidden">
            <span className="flex gap-2"><Phone className="h-4 w-4 text-[#6F8F72]" /> 023 815 105</span>
            <span className="flex gap-2"><Mail className="h-4 w-4 text-[#6F8F72]" /> kalitea.online@gmail.com</span>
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
            <span className="flex gap-2"><MapPin className="h-4 w-4 text-[#6F8F72]" /> Kosut Lajosa 14a, Nova Crnja</span>
            <span className="flex gap-2"><Phone className="h-4 w-4 text-[#6F8F72]" /> 023 815 105</span>
            <span className="flex gap-2"><Mail className="h-4 w-4 text-[#6F8F72]" /> kalitea.online@gmail.com</span>
          </div>
        </div>
      </div>
      <div className="border-t border-[#F1EEE7] px-4 py-3 text-center text-xs text-[#7A746B] md:py-5">
        Informacije na sajtu nisu zamena za savet lekara ili farmaceuta.
      </div>
    </footer>
  );
}
