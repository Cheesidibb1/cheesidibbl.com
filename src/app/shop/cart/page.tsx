import type { Metadata } from "next";
import Link from "next/link";
import CartView from "@/components/shop/cart-view";
import ShopNotice from "@/components/shop/shop-notice";
import { isShopConfigured } from "@/lib/shop/shopify";

export const metadata: Metadata = {
  title: "Cart",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-4xl font-bold">Your Cart</h1>
        <Link href="/shop" className="w95-btn">
          ← Keep shopping
        </Link>
      </div>

      {isShopConfigured() ? (
        <CartView />
      ) : (
        <ShopNotice title="Cart - Not configured">
          <p className="font-bold">The shop is not connected to Shopify yet.</p>
        </ShopNotice>
      )}
    </div>
  );
}
