import { Mail, MapPin, Phone } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { locations } from "@/data/locations";

export default function ContactPage() {
  const primaryLocation = locations[0];

  return (
    <PageShell>
      <section className="bg-[#f7f5ef] px-4 py-6 md:px-6">
        <div className="mx-auto max-w-[1320px] rounded-[18px] bg-white/70 p-4 shadow-[0_24px_90px_rgba(15,23,42,0.06)] md:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Kontakt</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-950 md:text-4xl">Kontakt i lokacija apoteke.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Za pitanja o porudžbini, dostupnosti proizvoda ili savet farmaceuta, pošaljite nam poruku ili nas kontaktirajte direktno.
          </p>

          <div className="mt-6 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="grid gap-4">
              <article className="rounded-[18px] border border-emerald-950/10 bg-white p-5">
                <h2 className="text-xl font-semibold text-slate-950">{primaryLocation.name}</h2>
                <div className="mt-4 grid gap-3 text-sm text-slate-600">
                  <span className="flex gap-2"><MapPin className="h-4 w-4 text-emerald-700" /> {primaryLocation.address}, {primaryLocation.city}</span>
                  <span className="flex gap-2"><Phone className="h-4 w-4 text-emerald-700" /> {primaryLocation.phone}</span>
                  <span className="flex gap-2"><Mail className="h-4 w-4 text-emerald-700" /> kalitea.online@gmail.com</span>
                </div>
                <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{primaryLocation.hours}</p>
              </article>

              <div className="overflow-hidden rounded-[18px] border border-emerald-950/10 bg-white shadow-[0_14px_36px_rgba(15,54,44,0.05)]">
                <iframe
                  title="Apotekar lokacija na Google Maps"
                  src="https://www.google.com/maps?q=Ko%C5%A1ut%20Lajo%C5%A1a%2014a%2C%20Nova%20Crnja&output=embed"
                  className="h-[280px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <form className="rounded-[18px] border border-emerald-950/10 bg-white p-5">
              <h2 className="text-xl font-semibold tracking-tight text-slate-950">Pošaljite poruku</h2>
              <div className="mt-5 grid gap-3">
                <div>
                  <Label htmlFor="name" className="text-sm">Ime i prezime</Label>
                  <Input id="name" className="mt-2 h-10 rounded-xl border-emerald-950/10" />
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm">Email</Label>
                  <Input id="email" type="email" className="mt-2 h-10 rounded-xl border-emerald-950/10" />
                </div>
                <div>
                  <Label htmlFor="message" className="text-sm">Poruka</Label>
                  <Textarea id="message" className="mt-2 min-h-32 rounded-xl border-emerald-950/10" />
                </div>
                <Button className="h-10 rounded-full bg-emerald-700 text-white hover:bg-emerald-800">Pošalji upit</Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
