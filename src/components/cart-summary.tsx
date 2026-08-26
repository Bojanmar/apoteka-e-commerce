"use client";

import Image from "next/image";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart";
import { FREE_DELIVERY_THRESHOLD, getDeliveryPriceForSubtotal } from "@/lib/order-settings";

const formatter = new Intl.NumberFormat("sr-RS");

export function CartSummary({ checkout = false, deliveryPrice = 400 }: { checkout?: boolean; deliveryPrice?: number }) {
  const { subtotal, count, items } = useCart();
  const delivery = count > 0 ? getDeliveryPriceForSubtotal(subtotal, deliveryPrice) : 0;
  const total = subtotal + delivery;
  const amountUntilFreeDelivery = Math.max(FREE_DELIVERY_THRESHOLD - subtotal, 0);

  return (
    <div className="self-start border border-[#ECE6DD] bg-[#FDFCF8] p-6 shadow-[0_18px_52px_rgba(76,61,43,0.06)]">
      {checkout ? (
        <div className="border-b border-[#EEE7DC] pb-5">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#1F2A44]">Sažetak</h2>
        </div>
      ) : (
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#1F2A44]">Sažetak</h2>
      )}
      {checkout && items.length ? (
        <div className="mt-6 grid gap-3">
          {items.map((item) => (
            <div key={item.id} className="grid grid-cols-[58px_1fr_auto] items-center gap-3">
              <div className="relative h-14 w-14 border border-[#ECE6DD] bg-[#FAF7F2]">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="56px"
                    className="object-contain p-1.5 mix-blend-multiply"
                  />
                ) : (
                  <div className="h-full w-full bg-[linear-gradient(135deg,#EEF1E8,#FDFCF8)]" />
                )}
                <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-[#1F2A44] px-1 text-[11px] font-semibold leading-none text-white">
                  {item.quantity}
                </span>
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[#1F2A44]">{item.name}</p>
                {item.brand ? <p className="mt-0.5 truncate text-xs text-[#7A746B]">{item.brand}</p> : null}
              </div>
              <p className="whitespace-nowrap text-sm font-medium tabular-nums text-[#1F2A44]">
                {formatter.format(item.price * item.quantity)} RSD
              </p>
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-6 grid gap-3 text-sm text-[#6D665B]">
        <div className="flex justify-between"><span>Proizvodi</span><span className="text-[#1F2A44]">{count}</span></div>
        <div className="flex justify-between"><span>Međuzbir</span><span className="text-[#1F2A44]">{formatter.format(subtotal)} RSD</span></div>
        <div className="flex justify-between">
          <span>Dostava</span>
          <span className="text-[#1F2A44]">{delivery === 0 && count > 0 ? "Besplatna" : `${formatter.format(delivery)} RSD`}</span>
        </div>
      </div>
      {count > 0 && amountUntilFreeDelivery > 0 ? (
        <p className="mt-4 border-l-2 border-[#B8892F] pl-3 text-[11px] leading-5 text-[#7A746B]">
          Još {formatter.format(amountUntilFreeDelivery)} RSD do besplatne dostave.
        </p>
      ) : null}

      <Separator className="my-6 bg-[#ECE6DD]" />
      <div className="grid grid-cols-[1fr_auto] items-end gap-6 text-[#1F2A44]">
        <span className="text-[1.8rem] font-medium tracking-[-0.04em]">Ukupno</span>
        <span className="whitespace-nowrap text-[2.05rem] font-medium tracking-[-0.05em] tabular-nums">
          {formatter.format(total)} <span className="text-base uppercase tracking-[0.16em] text-[#586173]">RSD</span>
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-[#586173]">Ukupno uključuje cenu proizvoda i dostavu.</p>
      <p className="mt-1 text-xs leading-5 text-[#7A746B]">PDV je uključen u prikazane cene.</p>

      {checkout ? (
        <div className="mt-6">
          <input
            type="hidden"
            name="cartItems"
            form="checkout-form"
            value={JSON.stringify(items.map((item) => ({ id: item.id, slug: item.slug, name: item.name, price: item.price, quantity: item.quantity })))}
          />
          <label className="mb-5 flex cursor-pointer items-start gap-3 border-t border-[#ECE6DD] pt-5 text-xs leading-5 text-[#586173]">
            <input name="termsAccepted" form="checkout-form" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#1F2A44]" />
            <span>
              Saglasan/a sam sa{" "}
              <Link href="/uslovi-kupovine" target="_blank" className="font-medium text-[#1F2A44] underline underline-offset-3">
                Uslovima kupovine
              </Link>
              .
            </span>
          </label>
          <label className="mb-5 flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#586173]">
            <input name="marketingConsent" form="checkout-form" type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-[#1F2A44]" />
            <span>
              Želim da primam obaveštenja o akcijama, popustima i promotivnom materijalu putem e-maila, SMS-a, Vibera
              ili drugog kanala komunikacije. Ovaj pristanak nije uslov za kupovinu.
            </span>
          </label>
          <button
            type="submit"
            form="checkout-form"
            className="inline-flex h-12 w-full cursor-pointer items-center justify-center bg-[#1F2A44] px-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-white transition hover:bg-[#24324A]"
          >
            Potvrdi porudžbinu
          </button>
          <Link href="/proizvodi" className="mt-4 inline-flex w-full justify-center text-[11px] uppercase tracking-[0.26em] text-[#7A746B] transition hover:text-[#1F2A44]">
            Nastavi kupovinu
          </Link>
        </div>
      ) : count > 0 ? (
        <Link href="/placanje" className="mt-8 inline-flex h-12 w-full items-center justify-center bg-[#1F2A44] px-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-white transition hover:bg-[#24324A]">
          Nastavi na plaćanje
        </Link>
      ) : (
        <Link href="/proizvodi" className="mt-4 inline-flex w-full justify-center text-[11px] uppercase tracking-[0.26em] text-[#7A746B] transition hover:text-[#1F2A44]">
          Nastavi kupovinu
        </Link>
      )}
    </div>
  );
}
