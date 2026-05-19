import { CreditCard, Truck, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function CheckoutForm() {
  return (
    <form id="checkout-form" className="grid gap-8">
      <CheckoutSection icon={UserRound} title="Kontakt informacije">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Ime i prezime" placeholder="Unesite ime" />
          <Field label="Telefon" placeholder="+381..." />
          <Field label="Email" placeholder="email@primer.rs" className="md:col-span-2" />
        </div>
      </CheckoutSection>

      <CheckoutSection icon={Truck} title="Dostava">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Adresa" placeholder="Ulica i broj" className="md:col-span-2" />
          <Field label="Grad" placeholder="Novi Sad" />
          <Field label="Postanski broj" placeholder="21000" />
          <div className="md:col-span-2">
            <Label htmlFor="note" className="text-sm text-[#1F2A44]">Napomena za dostavu</Label>
            <Textarea
              id="note"
              className="mt-2 min-h-28 rounded-none border-x-0 border-b-0 border-t border-[#ECE6DD] bg-transparent px-0 text-sm shadow-none focus-visible:ring-0"
              placeholder="Opciona napomena"
            />
          </div>
        </div>
      </CheckoutSection>

      <CheckoutSection icon={CreditCard} title="Placanje">
        <div className="grid gap-3">
          <label className="group cursor-pointer">
            <input type="radio" name="payment" defaultChecked className="peer sr-only" />
            <span className="flex items-center justify-between border-t border-[#ECE6DD] py-5 text-[15px] font-medium text-[#1F2A44] transition group-hover:text-[#111827]">
              <span>Placanje pouzecem</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#9C958A] transition peer-checked:border-[#1F2A44] peer-checked:bg-[#1F2A44]">
                <span className="h-2 w-2 rounded-full bg-white opacity-0 transition peer-checked:opacity-100" />
              </span>
            </span>
          </label>
          <label className="group cursor-pointer">
            <input type="radio" name="payment" className="peer sr-only" />
            <span className="flex items-center justify-between border-t border-[#ECE6DD] py-5 text-[15px] font-medium text-[#1F2A44] transition group-hover:text-[#111827]">
              <span>Karticno placanje</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#9C958A] transition peer-checked:border-[#1F2A44] peer-checked:bg-[#1F2A44]">
                <span className="h-2 w-2 rounded-full bg-white opacity-0 transition peer-checked:opacity-100" />
              </span>
            </span>
          </label>
        </div>
      </CheckoutSection>
    </form>
  );
}

function CheckoutSection({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof UserRound;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-[#D8D1C6] pt-5">
      <h2 className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6F8F72]">
        <Icon className="h-4.5 w-4.5 text-[#6F8F72]" />
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Field({ label, placeholder, className }: { label: string; placeholder: string; className?: string }) {
  const id = label.toLowerCase().replaceAll(" ", "-");

  return (
    <div className={className}>
      <Label htmlFor={id} className="text-sm text-[#1F2A44]">{label}</Label>
      <Input
        id={id}
        placeholder={placeholder}
        className="mt-2 h-12 rounded-none border-x-0 border-b-0 border-t border-[#ECE6DD] bg-transparent px-0 text-sm shadow-none focus-visible:ring-0"
      />
    </div>
  );
}
