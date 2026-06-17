import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { locations } from "@/data/locations";
import { sendContactMessage } from "@/app/kontakt/actions";
import { getMerchantInfo } from "@/lib/merchant-info";

export const metadata: Metadata = {
  title: "Kontakt i lokacije",
  description: "Kontakt podaci i lokacije apoteke Kalitea Plus u Novoj Crnji i Banatskom Karadjordjevu.",
  alternates: {
    canonical: "/kontakt",
  },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ sent?: string; error?: string }> }) {
  const params = await searchParams;
  const merchant = getMerchantInfo();

  return (
    <PageShell>
      <section className="bg-[#FBF8F4] px-4 py-8 md:px-6 md:py-10">
        <div className="mx-auto max-w-[1480px]">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6F8F72]">Kontakt</p>
          <h1 className="mt-3 max-w-2xl text-3xl font-light tracking-[-0.05em] text-[#1F2A44] md:text-5xl">
            Kontakt i lokacije apoteka.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#6D665B] md:text-base">
            Za pitanja o porudžbini, dostupnosti proizvoda ili savet farmaceuta, pošaljite nam poruku ili nas posetite u jednoj od apoteka.
          </p>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {locations.map((location) => (
              <article key={location.id} className="grid gap-6 border-t border-[#D8D1C6] pt-6">
                <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
                  <div className="overflow-hidden rounded-[6px] bg-[#FDFCF8]">
                    <div className="relative aspect-[4/4.2]">
                      <Image src={location.image} alt={location.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                    </div>
                  </div>
                  <div className="flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6F8F72]">Lokacija</p>
                      <h2 className="mt-3 text-3xl font-light tracking-[-0.04em] text-[#1F2A44]">{location.name}</h2>
                    </div>
                    <div className="grid gap-4 text-sm text-[#586173]">
                      <span className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6F8F72]" /> {location.address}, {location.city}</span>
                      {location.phone ? <span className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#6F8F72]" /> {location.phone}</span> : null}
                      {location.email ? <span className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#6F8F72]" /> {location.email}</span> : null}
                      {location.hours ? <span className="flex gap-3"><Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-[#6F8F72]" /> {location.hours}</span> : null}
                    </div>
                    <Link href={location.mapsHref} className="inline-flex h-11 items-center justify-center border border-[#1F2A44] px-6 text-sm font-medium text-[#1F2A44] transition hover:bg-[#1F2A44] hover:text-white">
                      Otvori Google Maps
                    </Link>
                  </div>
                </div>

                <div className="overflow-hidden rounded-[6px] border border-[#ECE6DD] bg-[#FDFCF8]">
                  <iframe
                    title={`${location.name} Google Maps`}
                    src={location.mapEmbed}
                    className="h-[300px] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 border-t border-[#D8D1C6] pt-5">
            <div className="grid max-w-6xl gap-x-8 gap-y-2 text-xs leading-6 text-[#7A746B] sm:grid-cols-2 lg:grid-cols-[minmax(360px,1.4fr)_auto_auto_auto]">
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6F8F72] sm:col-span-2 lg:col-span-4">Podaci o firmi</h2>
              <p className="lg:whitespace-nowrap"><strong className="font-medium text-[#1F2A44]">Naziv:</strong> {merchant.legalName}</p>
              <p><strong className="font-medium text-[#1F2A44]">PIB:</strong> {merchant.pib}</p>
              <p><strong className="font-medium text-[#1F2A44]">Maticni broj:</strong> {merchant.registrationNumber}</p>
              <p><strong className="font-medium text-[#1F2A44]">Email:</strong> <a className="underline decoration-[#D7C9B7] underline-offset-2 transition hover:text-[#1F2A44]" href={`mailto:${merchant.email}`}>{merchant.email}</a></p>
            </div>
          </div>

          <section className="mx-auto mt-12 max-w-4xl border-t border-[#D8D1C6] pt-6">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6F8F72]">Poruka</p>
            <div className="mx-auto mt-5 max-w-3xl border border-[#ECE6DD] bg-[#FDFCF8] px-5 py-7 shadow-[0_18px_52px_rgba(76,61,43,0.045)] md:px-8 md:py-8">
              <h2 className="text-center text-3xl font-light tracking-[-0.04em] text-[#1F2A44]">Posaljite upit.</h2>
              <form action={sendContactMessage} className="mt-6 grid gap-5">
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                {params.sent ? <p className="text-center text-sm text-[#315C45]">Poruka je uspešno poslata.</p> : null}
                {params.error ? <p className="text-center text-sm text-red-700">Poruka nije poslata. Proverite polja ili pokusajte ponovo.</p> : null}
                <div className="grid gap-4 md:grid-cols-2">
                  <Field id="name" label="Ime i prezime" required />
                  <Field id="email" label="Email" type="email" required />
                </div>
                <div>
                  <Label htmlFor="message" className="text-sm text-[#1F2A44]">Poruka</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    maxLength={3000}
                    className="mt-2 min-h-36 rounded-[6px] border border-[#ECE6DD] bg-[#FBF8F4] px-4 py-3 text-sm shadow-none focus-visible:border-[#6F8F72] focus-visible:ring-2 focus-visible:ring-[#6F8F72]/15"
                  />
                </div>
                <Button className="mx-auto h-12 w-full max-w-[260px] cursor-pointer bg-[#1F2A44] text-white hover:bg-[#24324A]">Pošalji upit</Button>
              </form>
            </div>
          </section>
        </div>
      </section>
    </PageShell>
  );
}

function Field({ id, label, type = "text", required = false }: { id: string; label: string; type?: string; required?: boolean }) {
  return (
    <div>
      <Label htmlFor={id} className="text-sm text-[#1F2A44]">{label}</Label>
      <Input
        id={id}
        name={id}
        type={type}
        required={required}
        maxLength={type === "email" ? 160 : 120}
        className="mt-2 h-12 rounded-[6px] border border-[#ECE6DD] bg-[#FBF8F4] px-4 text-sm shadow-none focus-visible:border-[#6F8F72] focus-visible:ring-2 focus-visible:ring-[#6F8F72]/15"
      />
    </div>
  );
}
