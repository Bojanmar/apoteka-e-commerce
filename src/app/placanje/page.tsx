import { CartSummary } from "@/components/cart-summary";
import { CheckoutForm } from "@/components/checkout-form";
import { PageShell } from "@/components/page-shell";

export default function CheckoutPage() {
  return (
    <PageShell>
      <section className="px-4 py-10 md:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Checkout</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-slate-950 md:text-6xl">Plaćanje bez suvišnih koraka.</h1>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
            <CheckoutForm />
            <CartSummary checkout />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
