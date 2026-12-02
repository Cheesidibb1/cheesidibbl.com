"use client";

import Link from "next/link";
import { formatMoney } from "@/lib/shop/format";
import { useCart } from "./cart-provider";
import ProductImage from "./product-image";

export default function CartView() {
  const { cart, busy, error, setQuantity, removeLine } = useCart();

  if (!cart || cart.lines.length === 0) {
    return (
      <div className="w95-sunken px-4 py-10 text-center">
        <p className="mb-4 font-bold">Your cart is empty.</p>
        <Link href="/shop" className="w95-btn">
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {error ? (
        <p role="alert" className="w95-sunken px-3 py-2 text-sm text-[#800000]">
          ⚠ {error}
        </p>
      ) : null}

      <ul className="flex flex-col gap-3" aria-busy={busy}>
        {cart.lines.map((line) => (
          <li key={line.id} className="w95-window grid grid-cols-[72px_1fr] gap-3 p-3 sm:grid-cols-[88px_1fr_auto]">
            <ProductImage image={line.image} alt={line.productTitle} sizes="88px" />
            <div className="flex min-w-0 flex-col gap-1">
              <Link href={`/shop/${line.productHandle}`} className="font-bold hover:underline">
                {line.productTitle}
              </Link>
              {line.variantTitle !== "Default Title" ? (
                <span className="text-xs text-[#4d4d4d]">{line.variantTitle}</span>
              ) : null}
              <span className="text-sm">{formatMoney(line.unitPrice)} each</span>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  className="w95-btn w95-ctrl"
                  aria-label={`Decrease quantity of ${line.productTitle}`}
                  disabled={busy}
                  onClick={() => setQuantity(line.id, line.quantity - 1)}
                >
                  −
                </button>
                <span className="w95-sunken min-w-8 px-2 py-0.5 text-center" aria-live="polite">
                  {line.quantity}
                </span>
                <button
                  type="button"
                  className="w95-btn w95-ctrl"
                  aria-label={`Increase quantity of ${line.productTitle}`}
                  disabled={busy || line.quantity >= 99}
                  onClick={() => setQuantity(line.id, line.quantity + 1)}
                >
                  +
                </button>
                <button
                  type="button"
                  className="w95-btn ml-2 min-w-0 px-2 py-0.5 text-xs"
                  disabled={busy}
                  onClick={() => removeLine(line.id)}
                >
                  Remove
                </button>
              </div>
            </div>
            <p className="col-span-2 text-right font-bold sm:col-span-1">{formatMoney(line.total)}</p>
          </li>
        ))}
      </ul>

      <div className="w95-window flex flex-col gap-3 p-4">
        <div className="flex items-center justify-between text-lg font-bold">
          <span>Subtotal</span>
          <span>{formatMoney(cart.subtotal)}</span>
        </div>
        <p className="text-xs text-[#4d4d4d]">Shipping and taxes are calculated at checkout.</p>
        <a href={cart.checkoutUrl} className="w95-btn w95-btn--default justify-center py-2 font-bold">
          Checkout →
        </a>
        <p className="text-center text-xs text-[#4d4d4d]">Secure payment is handled by Shopify.</p>
      </div>
    </div>
  );
}
