import { CartSummary } from "@/components/cart-summary";
import { CheckoutForm } from "@/components/checkout-form";
import { CheckoutSecurityPanel } from "@/components/checkout-security-panel";
import { PageShell } from "@/components/page-shell";
import { getDeliveryPrice } from "@/lib/order-settings";

export const metadata = {
  title: "Plaćanje",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const deliveryPrice = getDeliveryPrice();

  return (
    <PageShell>
      <section className="bg-[#FBF8F4] px-3 py-3 md:px-6 md:py-6">
        <div className="mx-auto max-w-[1210px]">
          <div className="grid justify-center gap-6 lg:grid-cols-[minmax(0,650px)_424px] lg:gap-12">
            <CheckoutForm error={params.error} />
            <div className="grid self-start gap-4 lg:sticky lg:top-24">
              <CartSummary checkout deliveryPrice={deliveryPrice} />
              <CheckoutSecurityPanel />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
