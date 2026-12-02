"use client";

import Link from "next/link";
import { useState } from "react";
import { formatMoney } from "@/lib/shop/format";
import type { ShopVariant } from "@/types/shop";
import { useCart } from "./cart-provider";

export default function AddToCart({ variants }: { variants: ShopVariant[] }) {
  const { addItem, busy, error } = useCart();
  const firstAvailable = variants.find((v) => v.availableForSale) ?? variants[0];
  const [variantId, setVariantId] = useState(firstAvailable?.id ?? "");
  const [added, setAdded] = useState(false);

  const variant = variants.find((v) => v.id === variantId);
  const hasChoices = variants.length > 1;

  if (!variant) return null;

  async function handleAdd() {
    setAdded(false);
    setAdded(await addItem(variantId));
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-2xl font-bold">{formatMoney(variant.price)}</p>

      {hasChoices ? (
        <div className="flex flex-col gap-1">
          <label htmlFor="variant" className="text-sm font-bold">
            Option
          </label>
          <select
            id="variant"
            value={variantId}
            onChange={(e) => {
              setVariantId(e.target.value);
              setAdded(false);
            }}
            className="px-2 py-1.5"
          >
            {variants.map((v) => (
              <option key={v.id} value={v.id} disabled={!v.availableForSale}>
                {v.title}
                {v.availableForSale ? "" : " (sold out)"}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="w95-btn w95-btn--default font-bold"
          onClick={handleAdd}
          disabled={busy || !variant.availableForSale}
        >
          {!variant.availableForSale ? "Sold out" : busy ? "Adding..." : "Add to cart"}
        </button>
        {added ? (
          <Link href="/shop/cart" className="text-sm text-[#0000ee] underline">
            Added! View cart →
          </Link>
        ) : null}
      </div>

      {error ? (
        <p role="alert" className="w95-sunken px-3 py-2 text-sm text-[#800000]">
          ⚠ {error}
        </p>
      ) : null}
    </div>
  );
}
