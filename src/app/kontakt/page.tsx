import { Mail, MapPin, Phone } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { locations } from "@/data/locations";

export default function ContactPage() {
  return (
    <PageShell>
      <section className="px-4 py-10 md:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Kontakt</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-slate-950 md:text-6xl">Lokacije i podrška za porudžbine.</h1>
          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="grid gap-4">
              {locations.map((location) => (
                <article key={location.id} className="rounded-[2rem] border border-emerald-950/10 bg-white p-6">
                  <h2 className="text-xl font-semibold text-slate-950">{location.name}</h2>
                  <div className="mt-4 grid gap-3 text-sm text-slate-600">
                    <span className="flex gap-2"><MapPin className="h-4 w-4 text-emerald-700" /> {location.address}, {location.city}</span>
                    <span className="flex gap-2"><Phone className="h-4 w-4 text-emerald-700" /> {location.phone}</span>
                    <span className="flex gap-2"><Mail className="h-4 w-4 text-emerald-700" /> kalitea.online@gmail.com</span>
                  </div>
                  <p className="mt-4 rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-800">{location.hours}</p>
                </article>
              ))}
            </div>
            <form className="rounded-[2rem] border border-emerald-950/10 bg-white p-6">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Pošaljite poruku</h2>
              <div className="mt-6 grid gap-4">
                <div>
                  <Label htmlFor="name">Ime i prezime</Label>
                  <Input id="name" className="mt-2 h-12 rounded-2xl border-emerald-950/10" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" className="mt-2 h-12 rounded-2xl border-emerald-950/10" />
                </div>
                <div>
                  <Label htmlFor="message">Poruka</Label>
                  <Textarea id="message" className="mt-2 min-h-36 rounded-2xl border-emerald-950/10" />
                </div>
                <Button className="rounded-full bg-emerald-700 text-white hover:bg-emerald-800">Pošalji upit</Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
