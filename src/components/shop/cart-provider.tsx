"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Cart } from "@/types/shop";

const STORAGE_KEY = "cheesidibbl:shop-cart";

interface CartContextValue {
  cart: Cart | null;
  busy: boolean;
  error: string | null;
  addItem: (variantId: string, quantity?: number) => Promise<boolean>;
  setQuantity: (lineId: string, quantity: number) => Promise<void>;
  removeLine: (lineId: string) => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStoredId(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function storeId(id: string | null) {
  try {
    if (id) window.localStorage.setItem(STORAGE_KEY, id);
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // storage unavailable (private mode); cart simply won't persist
  }
}

async function cartRequest(body: Record<string, unknown>): Promise<Cart | null> {
  const response = await fetch("/api/shop/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await response.json().catch(() => ({}))) as { cart?: Cart | null; error?: string };
  if (!response.ok) throw new Error(data.error ?? "Cart request failed.");
  return data.cart ?? null;
}

/** Holds the Shopify cart for the /shop section; the cart id persists in localStorage. */
export function CartProvider({ children, enabled }: { children: ReactNode; enabled: boolean }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const id = enabled ? readStoredId() : null;
    if (!id) return;
    let cancelled = false;
    cartRequest({ action: "get", cartId: id })
      .then((loaded) => {
        if (cancelled) return;
        if (loaded) setCart(loaded);
        else storeId(null);
      })
      .catch(() => {
        // Leave the stored id alone; a transient failure shouldn't drop the cart.
      });
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  const run = useCallback(async (body: Record<string, unknown>): Promise<boolean> => {
    setBusy(true);
    setError(null);
    try {
      const next = await cartRequest(body);
      setCart(next);
      storeId(next?.id ?? null);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      return false;
    } finally {
      setBusy(false);
    }
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      busy,
      error,
      addItem: (variantId, quantity = 1) =>
        run({ action: "add", cartId: cart?.id ?? readStoredId() ?? undefined, variantId, quantity }),
      setQuantity: async (lineId, quantity) => {
        if (cart) await run({ action: "update", cartId: cart.id, lineId, quantity });
      },
      removeLine: async (lineId) => {
        if (cart) await run({ action: "remove", cartId: cart.id, lineId });
      },
    }),
    [cart, busy, error, run]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within <CartProvider>.");
  return ctx;
}
