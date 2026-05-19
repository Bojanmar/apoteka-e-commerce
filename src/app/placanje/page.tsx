import { CartSummary } from "@/components/cart-summary";
import { CheckoutForm } from "@/components/checkout-form";
import { PageShell } from "@/components/page-shell";

export default function CheckoutPage() {
  return (
    <PageShell>
      <section className="bg-[#f7f5ef] px-4 py-6 md:px-6">
        <div className="mx-auto max-w-[1320px] rounded-[18px] bg-white/70 p-4 shadow-[0_24px_90px_rgba(15,23,42,0.06)] md:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Checkout</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-950 md:text-4xl">Plaćanje bez suvišnih koraka.</h1>
          <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_320px]">
            <CheckoutForm />
            <CartSummary checkout />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
