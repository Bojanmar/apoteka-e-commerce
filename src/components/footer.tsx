import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { categories } from "@/data/categories";

export function Footer() {
  return (
    <footer className="border-t border-[#D8CDBB] bg-[#FBF8F1]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:px-6">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-2xl border border-[#D8CDBB] bg-[#F3ECE1]">
              <Image src="/logo.jpg" alt="Apotekar logo" width={42} height={42} className="h-10 w-10 object-contain opacity-85 saturate-0 contrast-110" />
            </span>
            <div>
              <p className="font-semibold text-slate-950">Apotekar Online</p>
              <p className="text-sm text-slate-500">Premium digitalna apoteka</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-slate-600">
            Pregledna online kupovina apotekarskih proizvoda uz jasne informacije, sigurnu porudžbinu i podršku farmaceuta.
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-950">Kupovina</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600">
            <Link href="/proizvodi">Svi proizvodi</Link>
            <Link href="/korpa">Korpa</Link>
            <Link href="/placanje">Plaćanje</Link>
            <Link href="/blog">Zdravstveni saveti</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold text-slate-950">Kategorije</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600">
            {categories.slice(0, 4).map((category) => (
              <Link key={category.id} href={`/proizvodi?category=${encodeURIComponent(category.name)}`}>
                {category.name}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold text-slate-950">Kontakt</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-600">
            <span className="flex gap-2"><MapPin className="h-4 w-4 text-emerald-700" /> Košut Lajoša 14a, Nova Crnja</span>
            <span className="flex gap-2"><Phone className="h-4 w-4 text-emerald-700" /> 023 815 105</span>
            <span className="flex gap-2"><Mail className="h-4 w-4 text-emerald-700" /> kalitea.online@gmail.com</span>
          </div>
        </div>
      </div>
      <div className="border-t border-emerald-950/10 px-4 py-5 text-center text-xs text-slate-500">
        Informacije na sajtu nisu zamena za savet lekara ili farmaceuta.
      </div>
    </footer>
  );
}
