"use client";

import Link from "next/link";
import { CreditCard } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart";

const formatter = new Intl.NumberFormat("sr-RS");

export function CartSummary({ checkout = false }: { checkout?: boolean }) {
  const { subtotal, count, items } = useCart();
  const delivery = count > 0 ? 390 : 0;
  const total = subtotal + delivery;

  return (
    <div className="border border-[#ECE6DD] bg-[#FDFCF8] p-6 shadow-[0_18px_52px_rgba(76,61,43,0.06)] lg:sticky lg:top-24">
      {checkout ? (
        <div className="border-b border-[#EEE7DC] pb-5">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#1F2A44]">Sazetak</h2>
        </div>
      ) : (
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#1F2A44]">Sazetak</h2>
      )}
      <div className="mt-6 grid gap-3 text-sm text-[#6D665B]">
        <div className="flex justify-between"><span>Proizvodi</span><span className="text-[#1F2A44]">{count}</span></div>
        <div className="flex justify-between"><span>Medjuzbir</span><span className="text-[#1F2A44]">{formatter.format(subtotal)} RSD</span></div>
        <div className="flex justify-between"><span>Dostava</span><span className="text-[#1F2A44]">{formatter.format(delivery)} RSD</span></div>
      </div>
      <Separator className="my-6 bg-[#ECE6DD]" />
      {checkout ? (
        <div className="mb-6">
          <h3 className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6F8F72]">
            <CreditCard className="h-4.5 w-4.5" />
            Placanje
          </h3>
          <div className="grid gap-2 border-y border-[#ECE6DD]">
            <PaymentOption label="Placanje pouzecem" value="pouzecem" defaultChecked />
            <div className="flex min-h-12 items-center justify-between gap-4 py-3 text-[15px] font-medium text-[#9C958A]">
              <span>Karticno placanje</span>
              <span className="border border-[#ECE6DD] px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-[#B8892F]">Uskoro</span>
            </div>
          </div>
          <p className="mt-3 text-xs leading-5 text-[#7A746B]">Placanje karticom ce biti dostupno nakon Payspot integracije.</p>
        </div>
      ) : null}
      <div className="grid grid-cols-[1fr_auto] items-end gap-6 text-[#1F2A44]">
        <span className="text-[1.8rem] font-medium tracking-[-0.04em]">Ukupno</span>
        <span className="whitespace-nowrap text-[2.05rem] font-medium tracking-[-0.05em] tabular-nums">
          {formatter.format(total)} <span className="text-base uppercase tracking-[0.16em] text-[#586173]">RSD</span>
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-[#586173]">Placanje pouzecem ukljucuje cenu proizvoda i dostavu.</p>

      <div className="mt-6">
        {checkout ? (
          <>
            <input
              type="hidden"
              name="cartItems"
              form="checkout-form"
              value={JSON.stringify(items.map((item) => ({ id: item.id, slug: item.slug, name: item.name, price: item.price, quantity: item.quantity })))}
            />
            <button
              type="submit"
              form="checkout-form"
              className="inline-flex h-12 w-full cursor-pointer items-center justify-center bg-[#1F2A44] px-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-white transition hover:bg-[#24324A]"
            >
              Potvrdi porudzbinu
            </button>
          </>
        ) : null}
      </div>

      {!checkout && count > 0 ? (
        <Link href="/placanje" className="mt-8 inline-flex h-12 w-full items-center justify-center bg-[#1F2A44] px-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-white transition hover:bg-[#24324A]">
          Idi na checkout
        </Link>
      ) : (
        <Link href="/proizvodi" className="mt-4 inline-flex w-full justify-center text-[11px] uppercase tracking-[0.26em] text-[#7A746B] transition hover:text-[#1F2A44]">
          Nastavi kupovinu
        </Link>
      )}
    </div>
  );
}

function PaymentOption({ label, value, defaultChecked = false }: { label: string; value: string; defaultChecked?: boolean }) {
  return (
    <label className="group cursor-pointer border-b border-[#ECE6DD] last:border-b-0">
      <input
        type="radio"
        name="payment"
        value={value}
        form="checkout-form"
        defaultChecked={defaultChecked}
        className="peer sr-only"
      />
      <span className="flex min-h-12 items-center justify-between gap-4 py-3 text-[15px] font-medium text-[#1F2A44] transition group-hover:text-[#111827] peer-checked:[&_.radio-dot]:opacity-100 peer-checked:[&_.radio-shell]:border-[#1F2A44] peer-checked:[&_.radio-shell]:bg-[#1F2A44]">
        <span>{label}</span>
        <span className="radio-shell flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#9C958A] transition">
          <span className="radio-dot h-2 w-2 rounded-full bg-white opacity-0 transition" />
        </span>
      </span>
    </label>
  );
}
