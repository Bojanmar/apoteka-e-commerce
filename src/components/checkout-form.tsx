import { Banknote, Check, CreditCard, MapPin, PackageCheck, ShieldCheck, Truck, UserRound, WalletCards } from "lucide-react";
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
              className="mt-2 min-h-24 resize-none rounded-[6px] border border-[#ECE6DD] bg-[#FDFCF8] px-4 py-3 text-sm shadow-[0_8px_22px_rgba(31,42,68,0.025)] transition duration-200 ease-out placeholder:text-[#8A8177] focus-visible:border-[#6F8F72] focus-visible:ring-3 focus-visible:ring-[#6F8F72]/12 motion-reduce:transition-none md:min-h-20"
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
        <div className="grid gap-3">
          <PaymentOption
            label="Placanje pouzecem"
            description="Porudzbinu placate kuriru prilikom preuzimanja."
            value="pouzecem"
            icon={Banknote}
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
            icon={CreditCard}
            badge={payspotEnabled ? "Payspot" : "Uskoro"}
            disabled={!payspotEnabled}
          />
        </div>
        <div className="mt-4 border border-[#ECE6DD] bg-[#FDFCF8] px-4 py-4 shadow-[0_12px_30px_rgba(76,61,43,0.035)] md:px-5">
          <div className="mb-4 flex items-start gap-3 border-b border-[#ECE6DD] pb-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF1E8] text-[#6F8F72]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[13px] font-semibold text-[#1F2A44]">Sigurno karticno placanje</p>
              <p className="mt-0.5 text-xs leading-5 text-[#6D665B]">
                Podaci kartice obradjuju se na zasticenoj PaySpot stranici.
              </p>
            </div>
          </div>
          <PaymentBrandLogos showSecurity className="gap-x-4 gap-y-3 opacity-75 grayscale-[20%]" />
        </div>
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
        className="mt-2 h-12 rounded-[6px] border border-[#ECE6DD] bg-[#FDFCF8] px-4 text-sm shadow-[0_8px_22px_rgba(31,42,68,0.025)] transition duration-200 ease-out placeholder:text-[#8A8177] focus-visible:border-[#6F8F72] focus-visible:ring-3 focus-visible:ring-[#6F8F72]/12 motion-reduce:transition-none md:h-11"
      />
    </div>
  );
}

function PaymentOption({
  label,
  description,
  value,
  icon: Icon,
  badge,
  disabled = false,
  defaultChecked = false,
}: {
  label: string;
  description: string;
  value: string;
  icon: typeof CreditCard;
  badge?: string;
  disabled?: boolean;
  defaultChecked?: boolean;
}) {
  return (
    <label className="group block has-[:disabled]:cursor-not-allowed">
      <input
        type="radio"
        name="payment"
        value={value}
        defaultChecked={defaultChecked}
        disabled={disabled}
        className="peer sr-only"
      />
      <span className="grid min-h-24 grid-cols-[auto_1fr_auto] items-start gap-4 border border-[#D8D1C6] bg-[#FDFCF8] px-4 py-4 shadow-[0_10px_28px_rgba(76,61,43,0.035)] transition duration-200 group-hover:border-[#6F8F72]/60 group-hover:shadow-[0_14px_32px_rgba(76,61,43,0.06)] peer-checked:border-[#6F8F72] peer-checked:bg-[#F5F7F0] peer-checked:shadow-[0_14px_34px_rgba(111,143,114,0.12)] peer-focus-visible:ring-3 peer-focus-visible:ring-[#6F8F72]/20 peer-disabled:bg-[#FAF7F2] peer-disabled:opacity-55 md:px-5">
        <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full border border-[#ECE6DD] bg-[#FBF8F4] text-[#6F8F72] transition group-has-[:checked]:border-[#6F8F72]/30 group-has-[:checked]:bg-[#E7EEE4]">
          <Icon className="h-4.5 w-4.5" />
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
        <span className="radio-shell mt-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#B8B0A5] bg-[#FDFCF8] text-transparent transition group-has-[:checked]:border-[#6F8F72] group-has-[:checked]:bg-[#6F8F72] group-has-[:checked]:text-white">
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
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
