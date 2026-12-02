import { CartProvider } from "@/components/shop/cart-provider";
import { isShopConfigured } from "@/lib/shop/shopify";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <CartProvider enabled={isShopConfigured()}>{children}</CartProvider>;
}
