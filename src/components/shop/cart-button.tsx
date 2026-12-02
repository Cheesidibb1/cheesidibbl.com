"use client";

import Link from "next/link";
import { useCart } from "./cart-provider";

export default function CartButton() {
  const { cart } = useCart();
  const count = cart?.totalQuantity ?? 0;

  return (
    <Link href="/shop/cart" className="w95-btn" aria-label={`Shopping cart, ${count} items`}>
      <span aria-hidden="true">🛒</span> Cart ({count})
    </Link>
  );
}
