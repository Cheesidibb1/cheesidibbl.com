/** Shared (client + server safe) types for the Shopify-backed shop. */

export interface Money {
  amount: string;
  currencyCode: string;
}

export interface ShopImage {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
}

export interface ShopVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  selectedOptions: { name: string; value: string }[];
}

export interface ShopProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  productType: string;
  tags: string[];
  availableForSale: boolean;
  priceRange: { min: Money; max: Money };
  featuredImage: ShopImage | null;
  images: ShopImage[];
  variants: ShopVariant[];
}

export interface CartLine {
  id: string;
  quantity: number;
  total: Money;
  variantId: string;
  variantTitle: string;
  productHandle: string;
  productTitle: string;
  image: ShopImage | null;
  unitPrice: Money;
}

export interface Cart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  subtotal: Money;
  lines: CartLine[];
}
