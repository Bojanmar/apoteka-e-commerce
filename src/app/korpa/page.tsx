"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { PageShell } from "@/components/page-shell";
import { products } from "@/data/products";
import { useCart } from "@/lib/cart";

const formatter = new Intl.NumberFormat("sr-RS");

export default function CartPage() {
  const { items, subtotal, decrementItem, addItem, removeItem } = useCart();
  const delivery = items.length ? 390 : 0;
  const total = subtotal + delivery;

  return (
    <PageShell>
      <section className="bg-[#f8f7f3] px-5 pb-20 pt-12 md:px-10 md:pt-16">
        <div className="mx-auto max-w-[1680px]">
          {!items.length ? (
            <div className="pt-10">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#315c45]">Korpa</p>
              <h1 className="mt-4 text-5xl font-light tracking-[-0.05em] text-black md:text-7xl">Korpa je prazna.</h1>
              <div className="mt-8 max-w-xl">
                <EmptyState title="Korpa je prazna" description="Dodajte proizvode iz prodavnice i vratite se ovde za brz pregled porudžbine." cta="Pogledaj proizvode" href="/proizvodi" />
              </div>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-16">
              <section>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#315c45]">Korpa</p>
                <h1 className="mt-4 text-5xl font-light tracking-[-0.05em] text-black md:text-7xl">Pregled porudžbine.</h1>

                <div className="mt-12 border-t border-black/10">
                  {items.map((item) => {
                    const product = products.find((entry) => entry.id === item.id);

                    return (
                      <article key={item.id} className="grid grid-cols-[96px_1fr] gap-5 border-b border-black/10 py-6 md:grid-cols-[132px_1fr_auto] md:gap-8">
                        <Link href={`/proizvodi/${item.slug}`} className="relative aspect-[4/5] bg-[#efeee9]">
                          {product?.image ? (
                            <Image src={product.image} alt={item.name} fill sizes="132px" className="object-contain p-4 mix-blend-multiply" />
                          ) : (
                            <div className={`absolute inset-5 rounded-3xl bg-gradient-to-br ${product?.imageTone ?? "from-emerald-50 to-teal-100"}`} />
                          )}
                        </Link>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.24em] text-[#315c45]">{item.brand}</p>
                          <Link href={`/proizvodi/${item.slug}`}>
                            <h2 className="mt-2 text-lg font-light leading-tight tracking-[-0.02em]">{item.name}</h2>
                          </Link>
                          <p className="mt-2 text-sm text-black/45">{item.category}</p>
                          <div className="mt-5 inline-flex items-center border border-black/15">
                            <button type="button" onClick={() => decrementItem(item.id)} className="grid h-9 w-9 place-items-center transition hover:bg-black hover:text-white" aria-label="Smanji količinu">
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="grid h-9 min-w-10 place-items-center text-sm">{item.quantity}</span>
                            <button type="button" onClick={() => addItem(item)} className="grid h-9 w-9 place-items-center transition hover:bg-black hover:text-white" aria-label="Povećaj količinu">
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className="col-span-2 flex items-start justify-between gap-4 md:col-span-1 md:min-w-[150px] md:flex-col md:items-end">
                          <p className="text-sm">{formatter.format(item.price * item.quantity)} RSD</p>
                          <button type="button" onClick={() => removeItem(item.id)} className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-black/45 transition hover:text-black">
                            <X className="h-3.5 w-3.5" />
                            Ukloni
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              <aside className="h-fit border border-black/10 bg-[#f8f7f3] p-6 lg:sticky lg:top-28">
                <p className="text-[11px] uppercase tracking-[0.28em] text-black">Sažetak</p>
                <div className="mt-6 space-y-4 text-sm text-black/60">
                  <div className="flex justify-between gap-4">
                    <span>Proizvodi</span>
                    <span className="text-black">{items.reduce((sum, item) => sum + item.quantity, 0)}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Međuzbir</span>
                    <span className="text-black">{formatter.format(subtotal)} RSD</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Dostava</span>
                    <span className="text-black">{formatter.format(delivery)} RSD</span>
                  </div>
                </div>
                <div className="mt-6 flex justify-between border-t border-black/10 pt-6 text-lg">
                  <span>Ukupno</span>
                  <span>{formatter.format(total)} RSD</span>
                </div>
                <Link href="/placanje" className="mt-8 inline-flex h-12 w-full items-center justify-center border border-black bg-black px-8 text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-transparent hover:text-black">
                  Idi na checkout
                </Link>
                <Link href="/proizvodi" className="mt-4 inline-flex w-full justify-center text-[11px] uppercase tracking-[0.22em] text-black/50 transition hover:text-black">
                  Nastavi kupovinu
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
