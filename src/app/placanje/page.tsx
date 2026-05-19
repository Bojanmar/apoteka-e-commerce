import { CartSummary } from "@/components/cart-summary";
import { CheckoutForm } from "@/components/checkout-form";
import { PageShell } from "@/components/page-shell";

export default function CheckoutPage() {
  return (
    <PageShell>
      <section className="bg-[#FBF8F4] px-4 py-8 md:px-6 md:py-10">
        <div className="mx-auto max-w-[1480px]">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
            <CheckoutForm />
            <CartSummary checkout />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
