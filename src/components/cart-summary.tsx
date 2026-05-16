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
    <div className="rounded-[18px] border border-slate-100 bg-white p-5 shadow-[0_14px_36px_rgba(15,54,44,0.05)]">
      <h2 className="text-lg font-semibold tracking-tight text-slate-950">Pregled porudžbine</h2>
      <div className="mt-5 grid gap-3 text-sm">
        <div className="flex justify-between text-slate-600"><span>Proizvodi</span><span>{count}</span></div>
        <div className="flex justify-between text-slate-600"><span>Međuzbir</span><span>{formatter.format(subtotal)} RSD</span></div>
        <div className="flex justify-between text-slate-600"><span>Dostava</span><span>{formatter.format(delivery)} RSD</span></div>
      </div>
      <Separator className="my-5" />
      <div className="flex items-center justify-between text-lg font-semibold text-slate-950">
        <span>Ukupno</span>
        <span>{formatter.format(total)} RSD</span>
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-500">Cena je informativna za demo. Finalni trošak se potvrđuje u koraku plaćanja.</p>
      {!checkout && count > 0 ? (
        <Link href="/placanje" className="mt-6 inline-flex h-10 w-full items-center justify-center rounded-full bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-800">
          Nastavi na plaćanje
        </Link>
      ) : null}
    </div>
  );
}
