import { CreditCard, MapPin, PackageCheck, Truck, UserRound, WalletCards } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { createOrder } from "@/app/placanje/actions";
import { PaymentBrandLogos } from "@/components/payment-brand-logos";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getDeliveryDays, getDeliveryPrice, isPayspotEnabled } from "@/lib/order-settings";

const formatter = new Intl.NumberFormat("sr-RS");

export function CheckoutForm({ error }: { error?: string }) {
  const deliveryPrice = getDeliveryPrice();
  const deliveryDays = getDeliveryDays();
  const payspotEnabled = isPayspotEnabled();

  return (
    <form id="checkout-form" action={createOrder} className="grid gap-5 md:gap-6">
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error ? (
        <div className="border border-[#B8892F]/35 bg-[#FFF8EA] px-4 py-3 text-sm leading-6 text-[#7A4F12] shadow-[0_14px_34px_rgba(76,61,43,0.04)]">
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
              className="mt-2 min-h-24 resize-none rounded-[8px] border border-[#ECE6DD] bg-[#FDFCF8] px-4 py-3 text-sm shadow-[0_8px_22px_rgba(31,42,68,0.025)] transition duration-200 ease-out placeholder:text-[#8A8177] focus-visible:border-[#1F2A44]/45 focus-visible:ring-3 focus-visible:ring-[#6F8F72]/12 motion-reduce:transition-none md:min-h-20 md:rounded-none md:border-x-0 md:border-y md:bg-transparent md:px-0 md:shadow-none md:focus-visible:ring-0"
              placeholder="Opciona napomena"
            />
          </div>
        </div>
      </CheckoutSection>

      <CheckoutSection icon={PackageCheck} title="Nacin dostave">
        <div className="border border-[#D8D1C6] bg-[#FDFCF8] shadow-[0_12px_34px_rgba(76,61,43,0.045)]">
          <div className="flex min-h-20 items-center justify-between gap-5 px-4 py-4 md:px-5">
            <div>
              <p className="text-[15px] font-semibold text-[#1F2A44]">Kurirska dostava</p>
              <p className="mt-1 text-sm text-[#6D665B]">{deliveryDays}</p>
            </div>
            <p className="whitespace-nowrap text-[15px] font-semibold tabular-nums text-[#1F2A44]">
              {formatter.format(deliveryPrice)} RSD
            </p>
          </div>
        </div>
      </CheckoutSection>

      <CheckoutSection icon={WalletCards} title="Placanje">
        <div className="overflow-hidden border border-[#D8D1C6] bg-[#FDFCF8] shadow-[0_12px_34px_rgba(76,61,43,0.045)]">
          <PaymentOption
            label="Placanje pouzecem"
            description="Porudzbinu placate kuriru prilikom preuzimanja."
            value="pouzecem"
            defaultChecked
          />
          <PaymentOption
            label="Karticno placanje"
            description={
              payspotEnabled
                ? "Nakon potvrde porudzbine bicete preusmereni na Payspot za sigurnu uplatu."
                : "Placanje karticom ce biti dostupno nakon Payspot integracije."
            }
            value="kartica"
            badge={payspotEnabled ? "Payspot" : "Uskoro"}
            disabled={!payspotEnabled}
          />
        </div>
        <PaymentBrandLogos showSecurity className="mt-4" />
      </CheckoutSection>

      <CheckoutSection icon={MapPin} title="Adresa placanja">
        <div className="overflow-hidden border border-[#D8D1C6] bg-[#FDFCF8] shadow-[0_12px_34px_rgba(76,61,43,0.045)]">
          <BillingOption label="Ista kao adresa za dostavu" value="same" defaultChecked />
          <BillingOption label="Koristi drugu adresu za placanje" value="different" badge="Uskoro" disabled />
        </div>
      </CheckoutSection>

      <label className="flex cursor-pointer items-start gap-3 border border-[#D8D1C6] bg-[#FDFCF8] px-4 py-4 text-sm leading-6 text-[#586173]">
        <input name="termsAccepted" type="checkbox" required className="mt-1 h-4 w-4 accent-[#1F2A44]" />
        <span>
          Saglasan/a sam sa{" "}
          <Link href="/uslovi-kupovine" target="_blank" className="font-medium text-[#1F2A44] underline underline-offset-3">
            Uslovima kupovine
          </Link>{" "}
          i potvrdjujem porudzbinu sa obavezom placanja.
        </span>
      </label>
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
    <section className="border-t border-[#D8D1C6] bg-[#FBF8F4] pt-5 md:bg-transparent md:pt-4">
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
        className="mt-2 h-12 rounded-[8px] border border-[#ECE6DD] bg-[#FDFCF8] px-4 text-sm shadow-[0_8px_22px_rgba(31,42,68,0.025)] transition duration-200 ease-out placeholder:text-[#8A8177] focus-visible:border-[#1F2A44]/45 focus-visible:ring-3 focus-visible:ring-[#6F8F72]/12 motion-reduce:transition-none md:h-11 md:rounded-none md:border-x-0 md:border-b-0 md:border-t md:bg-transparent md:px-0 md:shadow-none md:focus-visible:ring-0"
      />
    </div>
  );
}

function PaymentOption({
  label,
  description,
  value,
  badge,
  disabled = false,
  defaultChecked = false,
}: {
  label: string;
  description: string;
  value: string;
  badge?: string;
  disabled?: boolean;
  defaultChecked?: boolean;
}) {
  return (
    <label className="group block border-b border-[#ECE6DD] last:border-b-0 has-[:disabled]:cursor-not-allowed">
      <input
        type="radio"
        name="payment"
        value={value}
        defaultChecked={defaultChecked}
        disabled={disabled}
        className="peer sr-only"
      />
      <span className="grid min-h-18 grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-4 transition group-hover:bg-[#FAF7F2] peer-checked:bg-[#FAF7F2] peer-checked:[&_.radio-dot]:opacity-100 peer-checked:[&_.radio-shell]:border-[#1F2A44] peer-disabled:opacity-62 md:px-5">
        <span className="radio-shell flex h-5 w-5 items-center justify-center rounded-full border border-[#9C958A] transition">
          <span className="radio-dot h-2.5 w-2.5 rounded-full bg-[#1F2A44] opacity-0 transition" />
        </span>
        <span>
          <span className="flex flex-wrap items-center gap-2 text-[15px] font-semibold text-[#1F2A44]">
            {label}
            {badge ? (
              <span className="border border-[#ECE6DD] bg-[#FDFCF8] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B8892F]">
                {badge}
              </span>
            ) : null}
          </span>
          <span className="mt-1 block text-sm leading-5 text-[#6D665B]">{description}</span>
        </span>
        <CreditCard className="h-5 w-5 text-[#6F8F72] opacity-80" />
      </span>
    </label>
  );
}

function BillingOption({
  label,
  value,
  badge,
  disabled = false,
  defaultChecked = false,
}: {
  label: string;
  value: string;
  badge?: string;
  disabled?: boolean;
  defaultChecked?: boolean;
}) {
  return (
    <label className="group block border-b border-[#ECE6DD] last:border-b-0 has-[:disabled]:cursor-not-allowed">
      <input
        type="radio"
        name="billing-address"
        value={value}
        defaultChecked={defaultChecked}
        disabled={disabled}
        className="peer sr-only"
      />
      <span className="grid min-h-14 grid-cols-[auto_1fr] items-center gap-4 px-4 py-3 transition group-hover:bg-[#FAF7F2] peer-checked:bg-[#FAF7F2] peer-checked:[&_.radio-dot]:opacity-100 peer-checked:[&_.radio-shell]:border-[#1F2A44] peer-disabled:opacity-62 md:px-5">
        <span className="radio-shell flex h-5 w-5 items-center justify-center rounded-full border border-[#9C958A] transition">
          <span className="radio-dot h-2.5 w-2.5 rounded-full bg-[#1F2A44] opacity-0 transition" />
        </span>
        <span className="flex flex-wrap items-center gap-2 text-[15px] font-medium text-[#1F2A44]">
          {label}
          {badge ? (
            <span className="border border-[#ECE6DD] bg-[#FDFCF8] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B8892F]">
              {badge}
            </span>
          ) : null}
        </span>
      </span>
    </label>
  );
}
