import { CartSummary } from "@/components/cart-summary";
import { CheckoutForm } from "@/components/checkout-form";
import { PageShell } from "@/components/page-shell";

export default function CheckoutPage() {
  return (
    <PageShell>
      <section className="bg-[#FBF8F4] px-3 py-3 md:px-6 md:py-6">
        <div className="mx-auto max-w-[1480px]">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_424px] lg:gap-10">
            <CheckoutForm />
            <CartSummary checkout />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
