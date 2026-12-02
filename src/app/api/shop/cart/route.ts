import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { addToCart, getCart, isShopConfigured, removeCartLine, updateCartLine } from "@/lib/shop/shopify";

const cartId = z.string().startsWith("gid://shopify/Cart/").max(200);
const lineId = z.string().startsWith("gid://shopify/CartLine/").max(200);
const variantId = z.string().startsWith("gid://shopify/ProductVariant/").max(200);

const requestSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("get"), cartId }),
  z.object({
    action: z.literal("add"),
    cartId: cartId.optional(),
    variantId,
    quantity: z.number().int().min(1).max(99),
  }),
  z.object({ action: z.literal("update"), cartId, lineId, quantity: z.number().int().min(0).max(99) }),
  z.object({ action: z.literal("remove"), cartId, lineId }),
]);

/** Thin proxy to the Shopify Cart API; keeps the storefront token on the server. */
export async function POST(request: NextRequest) {
  if (!isShopConfigured()) {
    return NextResponse.json({ error: "The shop is not configured yet." }, { status: 503 });
  }

  const parsed = requestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid cart request." }, { status: 400 });
  }

  const body = parsed.data;

  try {
    switch (body.action) {
      case "get":
        return NextResponse.json({ cart: await getCart(body.cartId) });
      case "add":
        return NextResponse.json({ cart: await addToCart(body.cartId, body.variantId, body.quantity) });
      case "update":
        return NextResponse.json({
          cart:
            body.quantity === 0
              ? await removeCartLine(body.cartId, body.lineId)
              : await updateCartLine(body.cartId, body.lineId, body.quantity),
        });
      case "remove":
        return NextResponse.json({ cart: await removeCartLine(body.cartId, body.lineId) });
    }
  } catch (error) {
    console.error("[shop/cart]", error);
    return NextResponse.json({ error: "Unable to update your cart. Please try again." }, { status: 502 });
  }
}
