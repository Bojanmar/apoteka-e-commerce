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
    <div className="border-t border-[#D8D1C6] pt-5 lg:sticky lg:top-28">
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6F8F72]">Pregled porudzbine</h2>
      <div className="mt-6 grid gap-4 text-sm">
        <div className="flex justify-between text-[#6D665B]"><span>Proizvodi</span><span>{count}</span></div>
        <div className="flex justify-between text-[#6D665B]"><span>Medjuzbir</span><span>{formatter.format(subtotal)} RSD</span></div>
        <div className="flex justify-between text-[#6D665B]"><span>Dostava</span><span>{formatter.format(delivery)} RSD</span></div>
      </div>
      <Separator className="my-6 bg-[#ECE6DD]" />
      <div className="flex items-center justify-between text-2xl font-semibold text-[#1F2A44]">
        <span>Ukupno</span>
        <span>{formatter.format(total)} RSD</span>
      </div>
      <p className="mt-4 text-sm leading-7 text-[#586173]">Cena je informativna za demo. Finalni trosak se potvrdjuje u koraku placanja.</p>
      {!checkout && count > 0 ? (
        <Link href="/placanje" className="mt-8 inline-flex h-12 w-full items-center justify-center bg-[#1F2A44] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#24324A]">
          Nastavi na placanje
        </Link>
      ) : null}
    </div>
  );
}
