import { CreditCard, Truck, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function CheckoutForm() {
  return (
    <form className="grid gap-5">
      <section className="rounded-[2rem] border border-emerald-950/10 bg-white p-6">
        <h2 className="flex items-center gap-2 text-xl font-semibold text-slate-950"><UserRound className="h-5 w-5 text-emerald-700" /> Kontakt informacije</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Field label="Ime i prezime" placeholder="Unesite ime" />
          <Field label="Telefon" placeholder="+381..." />
          <Field label="Email" placeholder="email@primer.rs" className="md:col-span-2" />
        </div>
      </section>

      <section className="rounded-[2rem] border border-emerald-950/10 bg-white p-6">
        <h2 className="flex items-center gap-2 text-xl font-semibold text-slate-950"><Truck className="h-5 w-5 text-emerald-700" /> Dostava</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Field label="Adresa" placeholder="Ulica i broj" className="md:col-span-2" />
          <Field label="Grad" placeholder="Novi Sad" />
          <Field label="Poštanski broj" placeholder="21000" />
          <div className="md:col-span-2">
            <Label htmlFor="note">Napomena za dostavu</Label>
            <Textarea id="note" className="mt-2 rounded-2xl border-emerald-950/10" placeholder="Opciona napomena" />
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-emerald-950/10 bg-white p-6">
        <h2 className="flex items-center gap-2 text-xl font-semibold text-slate-950"><CreditCard className="h-5 w-5 text-emerald-700" /> Plaćanje</h2>
        <div className="mt-5 grid gap-3">
          <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-emerald-950/10 p-4 text-sm text-slate-700">
            <input type="radio" name="payment" defaultChecked className="accent-emerald-700" />
            Plaćanje pouzećem
          </label>
          <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-emerald-950/10 p-4 text-sm text-slate-700">
            <input type="radio" name="payment" className="accent-emerald-700" />
            Kartično plaćanje
          </label>
        </div>
      </section>

      <Button className="h-13 rounded-full bg-slate-950 text-white hover:bg-slate-800">Potvrdi porudžbinu</Button>
    </form>
  );
}

function Field({ label, placeholder, className }: { label: string; placeholder: string; className?: string }) {
  const id = label.toLowerCase().replaceAll(" ", "-");

  return (
    <div className={className}>
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} placeholder={placeholder} className="mt-2 h-12 rounded-2xl border-emerald-950/10 bg-white" />
    </div>
  );
}
