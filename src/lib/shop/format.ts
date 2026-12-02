import type { Money, ShopProduct } from "@/types/shop";

export function formatMoney({ amount, currencyCode }: Money): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currencyCode }).format(Number(amount));
}

/** "$20.00" or "From $20.00" when variants have different prices. */
export function formatPriceRange(product: ShopProduct): string {
  const { min, max } = product.priceRange;
  return min.amount === max.amount ? formatMoney(min) : `From ${formatMoney(min)}`;
}
