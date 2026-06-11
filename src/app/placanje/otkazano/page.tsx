import { PaymentResultPage } from "@/components/payment-result-page";

export const dynamic = "force-dynamic";
export const metadata = { title: "Otkazano kartično plaćanje", robots: { index: false, follow: false } };

export default async function PaymentCancelledPage({ searchParams }: { searchParams: Promise<{ order?: string; token?: string }> }) {
  const { order, token } = await searchParams;
  return <PaymentResultPage orderId={order} token={token} requestedOutcome="cancelled" />;
}
