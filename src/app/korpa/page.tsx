import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { CartSummary } from "@/components/cart-summary";
import { EmptyState } from "@/components/empty-state";
import { PageShell } from "@/components/page-shell";
import { products } from "@/data/products";

const formatter = new Intl.NumberFormat("sr-RS");
const cartItems = products.slice(0, 3);

export default function CartPage() {
  return (
    <PageShell>
      <section className="px-4 py-10 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-7 w-7 text-emerald-700" />
            <h1 className="text-4xl font-semibold tracking-[-0.05em] text-slate-950 md:text-6xl">Korpa</h1>
          </div>
          {cartItems.length ? (
            <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
              <div className="grid gap-4">
                {cartItems.map((item) => (
                  <article key={item.id} className="grid gap-4 rounded-[2rem] border border-emerald-950/10 bg-white p-4 sm:grid-cols-[120px_1fr_auto] sm:items-center">
                    <div className={`h-28 rounded-[1.5rem] bg-gradient-to-br ${item.imageTone}`} />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">{item.brand}</p>
                      <h2 className="mt-2 font-semibold text-slate-950">{item.name}</h2>
                      <p className="mt-1 text-sm text-slate-500">{item.category}</p>
                    </div>
                    <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                      <p className="font-semibold text-slate-950">{formatter.format(item.price)} RSD</p>
                      <div className="flex items-center gap-2">
                        <button className="grid h-9 w-9 place-items-center rounded-full border border-emerald-950/10" aria-label="Smanji"><Minus className="h-4 w-4" /></button>
                        <span className="text-sm font-semibold">1</span>
                        <button className="grid h-9 w-9 place-items-center rounded-full border border-emerald-950/10" aria-label="Povećaj"><Plus className="h-4 w-4" /></button>
                        <button className="grid h-9 w-9 place-items-center rounded-full text-slate-400 hover:text-red-600" aria-label="Ukloni"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <CartSummary />
            </div>
          ) : (
            <div className="mt-8">
              <EmptyState title="Korpa je prazna" description="Dodajte proizvode iz prodavnice i vratite se ovde za brz pregled porudžbine." cta="Pogledaj proizvode" href="/proizvodi" />
            </div>
          )}
          <Link href="/proizvodi" className="mt-6 inline-flex h-10 items-center justify-center rounded-full px-4 py-2 text-sm font-medium text-slate-700 hover:bg-white">
            Nastavi kupovinu
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
