"use client";

import Link from "next/link";
import { useConceptCart } from "@/components/concept-2/concept-cart-context";

const formatter = new Intl.NumberFormat("sr-RS");

export function ConceptCheckoutView() {
  const { items, subtotal, clearCart } = useConceptCart();

  return (
    <div className="mx-auto max-w-[1680px] px-5 pb-20 pt-32 md:px-10 md:pt-40">
      <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-16">
        <section>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#315c45]">Checkout</p>
          <h1 className="mt-4 text-5xl font-light tracking-[-0.05em] md:text-7xl">Podaci za porudžbinu.</h1>
          <form className="mt-12 grid gap-5">
            <div className="grid gap-5 md:grid-cols-2">
              <input className="h-12 border border-black/15 bg-transparent px-4 text-sm outline-none transition focus:border-black" placeholder="Ime i prezime" />
              <input className="h-12 border border-black/15 bg-transparent px-4 text-sm outline-none transition focus:border-black" placeholder="Telefon" />
            </div>
            <input className="h-12 border border-black/15 bg-transparent px-4 text-sm outline-none transition focus:border-black" placeholder="Email" />
            <input className="h-12 border border-black/15 bg-transparent px-4 text-sm outline-none transition focus:border-black" placeholder="Adresa za dostavu" />
            <textarea className="min-h-32 border border-black/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-black" placeholder="Napomena za farmaceuta ili dostavu" />
          </form>
        </section>

        <aside className="h-fit border border-black/10 p-6 lg:sticky lg:top-28">
          <p className="text-[11px] uppercase tracking-[0.28em] text-black">Porudžbina</p>
          <div className="mt-6 space-y-4 border-b border-black/10 pb-6">
            {items.length ? (
              items.map((item) => (
                <div key={item.id} className="flex justify-between gap-4 text-sm text-black/60">
                  <span>{item.name} x {item.quantity}</span>
                  <span className="text-black">{formatter.format(item.price * item.quantity)} RSD</span>
                </div>
              ))
            ) : (
              <p className="text-sm leading-6 text-black/55">Korpa je prazna. Dodajte proizvode pre slanja porudžbine.</p>
            )}
          </div>
          <div className="mt-6 flex justify-between text-lg">
            <span>Ukupno</span>
            <span>{formatter.format(subtotal)} RSD</span>
          </div>
          <button
            type="button"
            disabled={!items.length}
            onClick={clearCart}
            className="mt-8 inline-flex h-12 w-full items-center justify-center border border-black bg-black px-8 text-[11px] uppercase tracking-[0.22em] text-white transition hover:bg-transparent hover:text-black disabled:cursor-not-allowed disabled:border-black/20 disabled:bg-black/10 disabled:text-black/35"
          >
            Pošalji upit za porudžbinu
          </button>
          <Link href="/concept-2/korpa" className="mt-4 inline-flex w-full justify-center text-[11px] uppercase tracking-[0.22em] text-black/50 transition hover:text-black">
            Nazad na korpu
          </Link>
        </aside>
      </div>
    </div>
  );
}
