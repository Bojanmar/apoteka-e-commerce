"use client";

import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart";

const formatter = new Intl.NumberFormat("sr-RS");

export function CartSummary({ checkout = false }: { checkout?: boolean }) {
  const { subtotal, count } = useCart();
  const delivery = count > 0 ? 390 : 0;
  const total = subtotal + delivery;

  return (
    <div className="border border-[#ECE6DD] bg-[#FDFCF8] p-8 shadow-[0_18px_52px_rgba(76,61,43,0.06)] lg:sticky lg:top-28">
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#1F2A44]">Sazetak</h2>
      <div className="mt-8 grid gap-4 text-sm text-[#6D665B]">
        <div className="flex justify-between"><span>Proizvodi</span><span className="text-[#1F2A44]">{count}</span></div>
        <div className="flex justify-between"><span>Medjuzbir</span><span className="text-[#1F2A44]">{formatter.format(subtotal)} RSD</span></div>
        <div className="flex justify-between"><span>Dostava</span><span className="text-[#1F2A44]">{formatter.format(delivery)} RSD</span></div>
      </div>
      <Separator className="my-8 bg-[#ECE6DD]" />
      <div className="flex items-center justify-between text-[2rem] font-medium text-[#1F2A44]">
        <span>Ukupno</span>
        <span>{formatter.format(total)} RSD</span>
      </div>
      <p className="mt-4 text-sm leading-7 text-[#586173]">Cena je informativna za demo. Finalni trosak se potvrdjuje u koraku placanja.</p>

      <div className="mt-8">
        <button
          type="submit"
          form="checkout-form"
          className="inline-flex h-12 w-full items-center justify-center bg-[#1F2A44] px-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-white transition hover:bg-[#24324A]"
        >
          Potvrdi porudzbinu
        </button>
      </div>

      {!checkout && count > 0 ? (
        <Link href="/placanje" className="mt-8 inline-flex h-12 w-full items-center justify-center bg-[#1F2A44] px-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-white transition hover:bg-[#24324A]">
          Idi na checkout
        </Link>
      ) : (
        <Link href="/proizvodi" className="mt-5 inline-flex w-full justify-center text-[11px] uppercase tracking-[0.26em] text-[#7A746B] transition hover:text-[#1F2A44]">
          Nastavi kupovinu
        </Link>
      )}
    </div>
  );
}
