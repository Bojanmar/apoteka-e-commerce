"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { CartSummary } from "@/components/cart-summary";
import { EmptyState } from "@/components/empty-state";
import { PageShell } from "@/components/page-shell";
import { useCart } from "@/lib/cart";

const formatter = new Intl.NumberFormat("sr-RS");

export default function CartPage() {
  const { items, decrementItem, addItem, removeItem } = useCart();

  return (
    <PageShell>
      <section className="bg-[#f7f5ef] px-4 py-6 md:px-6">
        <div className="mx-auto max-w-[1480px] rounded-[18px] bg-white/70 p-4 shadow-[0_24px_90px_rgba(15,23,42,0.06)] md:p-6">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-6 w-6 text-emerald-700" />
            <h1 className="text-3xl font-semibold tracking-[-0.05em] text-slate-950 md:text-4xl">Korpa</h1>
          </div>

          {items.length ? (
            <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_360px]">
              <div className="grid gap-3">
                {items.map((item) => (
                  <article key={item.id} className="grid gap-4 rounded-[18px] border border-slate-100 bg-white p-4 shadow-[0_10px_28px_rgba(15,54,44,0.04)] sm:grid-cols-[1fr_auto] sm:items-center">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700">{item.brand}</p>
                      <h2 className="mt-2 font-semibold text-slate-950">{item.name}</h2>
                      <p className="mt-1 text-sm text-slate-500">{item.category}</p>
                    </div>
                    <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                      <p className="font-semibold text-slate-950">{formatter.format(item.price * item.quantity)} RSD</p>
                      <div className="flex items-center gap-2">
                        <button className="grid h-8 w-8 place-items-center rounded-full border border-emerald-950/10 transition hover:bg-emerald-50" aria-label="Smanji" onClick={() => decrementItem(item.id)}>
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-5 text-center text-sm font-semibold">{item.quantity}</span>
                        <button className="grid h-8 w-8 place-items-center rounded-full border border-emerald-950/10 transition hover:bg-emerald-50" aria-label="Povećaj" onClick={() => addItem(item)}>
                          <Plus className="h-4 w-4" />
                        </button>
                        <button className="grid h-8 w-8 place-items-center rounded-full text-slate-400 transition hover:bg-red-50 hover:text-red-600" aria-label="Ukloni" onClick={() => removeItem(item.id)}>
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <CartSummary />
            </div>
          ) : (
            <div className="mt-6">
              <EmptyState title="Korpa je prazna" description="Dodajte proizvode iz prodavnice i vratite se ovde za brz pregled porudžbine." cta="Pogledaj proizvode" href="/proizvodi" />
            </div>
          )}

          <Link href="/proizvodi" className="mt-5 inline-flex h-10 items-center justify-center rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-white">
            Nastavi kupovinu
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
