export const DEFAULT_DELIVERY_PRICE = 400;
export const DEFAULT_DELIVERY_DAYS = "1-3 radna dana";
export const FREE_DELIVERY_THRESHOLD = 6000;

export function getDeliveryPrice() {
  const parsed = Number(process.env.DELIVERY_PRICE);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : DEFAULT_DELIVERY_PRICE;
}

export function getDeliveryDays() {
  return process.env.ORDER_DELIVERY_DAYS?.trim() || DEFAULT_DELIVERY_DAYS;
}

export function getDeliveryPriceForSubtotal(subtotal: number, deliveryPrice = getDeliveryPrice()) {
  if (subtotal <= 0 || subtotal >= FREE_DELIVERY_THRESHOLD) return 0;
  return deliveryPrice;
}

export function isPayspotEnabled() {
  return process.env.PAYSPOT_ENABLED === "true";
}
