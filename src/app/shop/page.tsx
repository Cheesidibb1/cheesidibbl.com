import type { Metadata } from "next";
import CartButton from "@/components/shop/cart-button";
import ProductCard from "@/components/shop/product-card";
import ShopNotice from "@/components/shop/shop-notice";
import { getShopProducts, isShopConfigured } from "@/lib/shop/shopify";
import type { ShopProduct } from "@/types/shop";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Shop",
  description: "Physical products made by Cheesidibbl.",
};

export default async function ShopPage() {
  let products: ShopProduct[] = [];
  let failed = false;

  if (isShopConfigured()) {
    try {
      products = await getShopProducts();
    } catch (error) {
      console.error("[shop] failed to load products", error);
      failed = true;
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="mb-2 text-4xl font-bold">Shop</h1>
          <p className="text-zinc-400">Physical things I have made. Shipped to your door.</p>
        </div>
        {isShopConfigured() ? <CartButton /> : null}
      </header>

      {!isShopConfigured() ? (
        <ShopNotice title="Shop - Not configured">
          <p className="font-bold">The shop is not connected to Shopify yet.</p>
          <p>
            Set <code>SHOPIFY_STORE_DOMAIN</code> and <code>SHOPIFY_STOREFRONT_ACCESS_TOKEN</code> in the
            environment, then restart. See <code>.env.example</code>.
          </p>
        </ShopNotice>
      ) : failed ? (
        <ShopNotice title="Shop - Error">
          <p className="font-bold">Could not load products.</p>
          <p>The store did not respond. Please try again in a moment.</p>
        </ShopNotice>
      ) : products.length === 0 ? (
        <div className="w95-sunken px-4 py-10 text-center font-bold">Nothing for sale right now. Check back soon!</div>
      ) : (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <li key={product.id} className="flex">
              <div className="flex w-full">
                <ProductCard product={product} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
