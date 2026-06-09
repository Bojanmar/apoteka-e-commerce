export const KALBIOTIK_PRODUCT_ID = "ed02da03-1c67-450b-8bab-37491227f155";

export function getKalbiotikUnitPrice(quantity: number) {
  if (quantity === 6) return 465;
  if (quantity === 3) return 530;
  return 590;
}
