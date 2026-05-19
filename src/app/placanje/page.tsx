import { CartSummary } from "@/components/cart-summary";
import { CheckoutForm } from "@/components/checkout-form";
import { PageShell } from "@/components/page-shell";

export default function CheckoutPage() {
  return (
    <PageShell>
      <section className="bg-[#FBF8F4] px-4 py-8 md:px-6 md:py-10">
        <div className="mx-auto max-w-[1480px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6F8F72]">Checkout</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-light tracking-[-0.06em] text-[#1F2A44] md:text-[4.5rem]">
            Placanje bez suvisnih koraka.
          </h1>
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
            <CheckoutForm />
            <CartSummary checkout />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
