export const KALBIOTIK_PRODUCT_ID = "ed02da03-1c67-450b-8bab-37491227f155";
export const KALBIOTIK_ALLOWED_QUANTITIES = [1, 3, 6] as const;

export function isKalbiotikQuantityAllowed(quantity: number) {
  return KALBIOTIK_ALLOWED_QUANTITIES.includes(quantity as (typeof KALBIOTIK_ALLOWED_QUANTITIES)[number]);
}

export function getKalbiotikUnitPrice(quantity: number) {
  if (quantity === 6) return 465;
  if (quantity === 3) return 530;
  return 590;
}
