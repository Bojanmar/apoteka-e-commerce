import { redirect } from "next/navigation";
import { getPublicOrderWithItems } from "@/lib/orders";

export const dynamic = "force-dynamic";

export default async function PaymentResultRedirectPage({ searchParams }: { searchParams: Promise<{ order?: string; token?: string }> }) {
  const { order, token } = await searchParams;
  if (!order || !token) redirect("/placanje/neuspesno");

  const data = await getPublicOrderWithItems(order, token);
  const query = `order=${order}&token=${encodeURIComponent(token)}`;
  if (data?.order.status === "paid") redirect(`/placanje/uspesno?${query}`);
  if (data?.order.status === "payment_failed") redirect(`/placanje/neuspesno?${query}`);
  redirect(`/placanje/uspesno?${query}`);
}
