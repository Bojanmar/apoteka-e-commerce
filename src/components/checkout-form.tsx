import { Truck, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { createOrder } from "@/app/placanje/actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function CheckoutForm({ error }: { error?: string }) {
  return (
    <form id="checkout-form" action={createOrder} className="grid gap-6 md:gap-5">
      {error ? (
        <div className="border border-[#B8892F]/35 bg-[#FFF8EA] px-4 py-3 text-sm leading-6 text-[#7A4F12]">
          Proverite obavezna polja: ime, telefon, email, adresu i grad.
        </div>
      ) : null}
      <CheckoutSection icon={UserRound} title="Kontakt informacije">
        <div className="grid gap-4 md:grid-cols-2 md:gap-3">
          <Field label="Ime i prezime" placeholder="Unesite ime" required />
          <Field label="Telefon" placeholder="+381..." type="tel" required />
          <Field label="Email" placeholder="email@primer.rs" type="email" className="md:col-span-2" required />
        </div>
      </CheckoutSection>

      <CheckoutSection icon={Truck} title="Dostava">
        <div className="grid gap-4 md:grid-cols-2 md:gap-3">
          <Field label="Adresa" placeholder="Ulica i broj" className="md:col-span-2" required />
          <Field label="Grad" placeholder="Novi Sad" required />
          <Field label="Postanski broj" placeholder="21000" />
          <div className="md:col-span-2">
            <Label htmlFor="note" className="text-sm text-[#1F2A44]">Napomena za dostavu</Label>
            <Textarea
              id="note"
              name="note"
              className="mt-2 min-h-24 resize-none rounded-[14px] border border-[#ECE6DD] bg-[#FDFCF8]/72 px-4 py-3 text-sm shadow-[0_8px_22px_rgba(31,42,68,0.025)] transition duration-200 ease-out placeholder:text-[#8A8177] focus-visible:border-[#1F2A44]/45 focus-visible:ring-3 focus-visible:ring-[#6F8F72]/12 motion-reduce:transition-none md:min-h-20 md:rounded-none md:border-x-0 md:border-y md:bg-transparent md:px-0 md:shadow-none md:focus-visible:ring-0"
              placeholder="Opciona napomena"
            />
          </div>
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
    <section className="border-t border-[#D8D1C6] pt-5 md:pt-4">
      <h2 className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6F8F72]">
        <Icon className="h-4.5 w-4.5 text-[#6F8F72]" />
        {title}
      </h2>
      <div className="mt-5 md:mt-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  placeholder,
  className,
  required = false,
  type = "text",
}: {
  label: string;
  placeholder: string;
  className?: string;
  required?: boolean;
  type?: string;
}) {
  const id = label.toLowerCase().replaceAll(" ", "-");

  return (
    <div className={className}>
      <Label htmlFor={id} className="text-sm text-[#1F2A44]">{label}</Label>
      <Input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 h-12 rounded-[14px] border border-[#ECE6DD] bg-[#FDFCF8]/72 px-4 text-sm shadow-[0_8px_22px_rgba(31,42,68,0.025)] transition duration-200 ease-out placeholder:text-[#8A8177] focus-visible:border-[#1F2A44]/45 focus-visible:ring-3 focus-visible:ring-[#6F8F72]/12 motion-reduce:transition-none md:h-10 md:rounded-none md:border-x-0 md:border-b-0 md:border-t md:bg-transparent md:px-0 md:shadow-none md:focus-visible:ring-0"
      />
    </div>
  );
}
