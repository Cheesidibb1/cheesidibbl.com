/**
 * Shopify Storefront API client (server-side only).
 *
 * All shop data flows through this module so the rest of the app never touches
 * Shopify directly. Configure via env: SHOPIFY_STORE_DOMAIN and
 * SHOPIFY_STOREFRONT_ACCESS_TOKEN (see .env.example).
 */
import type { Cart, CartLine, Money, ShopImage, ShopProduct, ShopVariant } from "@/types/shop";

const API_VERSION = process.env.SHOPIFY_STOREFRONT_API_VERSION ?? "2025-07";

function getConfig() {
  const domain = process.env.SHOPIFY_STORE_DOMAIN?.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  return domain && token ? { domain, token } : null;
}

export function isShopConfigured(): boolean {
  return getConfig() !== null;
}

interface GraphQLResponse<T> {
  data?: T;
  errors?: { message: string }[];
}

async function storefront<T>(
  query: string,
  variables: Record<string, unknown> = {},
  cache: { revalidate: number } | "no-store" = "no-store"
): Promise<T> {
  const config = getConfig();
  if (!config) throw new Error("Shopify is not configured.");

  const response = await fetch(`https://${config.domain}/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": config.token,
    },
    body: JSON.stringify({ query, variables }),
    ...(cache === "no-store" ? { cache: "no-store" as const } : { next: { revalidate: cache.revalidate } }),
  });

  if (!response.ok) {
    throw new Error(`Shopify request failed (${response.status}).`);
  }

  const json = (await response.json()) as GraphQLResponse<T>;
  if (json.errors?.length || !json.data) {
    throw new Error(json.errors?.map((e) => e.message).join("; ") ?? "Empty Shopify response.");
  }
  return json.data;
}

/* ------------------------------ Products ------------------------------ */

const MONEY = `amount currencyCode`;
const IMAGE = `url altText width height`;

const PRODUCT_FIELDS = `
  id handle title description productType tags availableForSale
  priceRange { minVariantPrice { ${MONEY} } maxVariantPrice { ${MONEY} } }
  featuredImage { ${IMAGE} }
  images(first: 8) { nodes { ${IMAGE} } }
  variants(first: 100) {
    nodes {
      id title availableForSale
      price { ${MONEY} }
      selectedOptions { name value }
    }
  }
`;

interface RawProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  productType: string;
  tags: string[];
  availableForSale: boolean;
  priceRange: { minVariantPrice: Money; maxVariantPrice: Money };
  featuredImage: ShopImage | null;
  images: { nodes: ShopImage[] };
  variants: { nodes: ShopVariant[] };
}

function mapProduct(raw: RawProduct): ShopProduct {
  return {
    id: raw.id,
    handle: raw.handle,
    title: raw.title,
    description: raw.description,
    productType: raw.productType,
    tags: raw.tags,
    availableForSale: raw.availableForSale,
    priceRange: { min: raw.priceRange.minVariantPrice, max: raw.priceRange.maxVariantPrice },
    featuredImage: raw.featuredImage,
    images: raw.images.nodes,
    variants: raw.variants.nodes,
  };
}

const REVALIDATE = { revalidate: 60 };

/**
 * All shop products. Set SHOPIFY_COLLECTION_HANDLE to restrict the shop to one
 * collection (e.g. "physical-goods"); otherwise every published product shows.
 */
export async function getShopProducts(): Promise<ShopProduct[]> {
  const collection = process.env.SHOPIFY_COLLECTION_HANDLE;

  if (collection) {
    const data = await storefront<{ collection: { products: { nodes: RawProduct[] } } | null }>(
      `query Collection($handle: String!) {
        collection(handle: $handle) { products(first: 100) { nodes { ${PRODUCT_FIELDS} } } }
      }`,
      { handle: collection },
      REVALIDATE
    );
    return (data.collection?.products.nodes ?? []).map(mapProduct);
  }

  const data = await storefront<{ products: { nodes: RawProduct[] } }>(
    `query Products { products(first: 100, sortKey: BEST_SELLING) { nodes { ${PRODUCT_FIELDS} } } }`,
    {},
    REVALIDATE
  );
  return data.products.nodes.map(mapProduct);
}

export async function getShopProduct(handle: string): Promise<ShopProduct | null> {
  const data = await storefront<{ product: RawProduct | null }>(
    `query Product($handle: String!) { product(handle: $handle) { ${PRODUCT_FIELDS} } }`,
    { handle },
    REVALIDATE
  );
  return data.product ? mapProduct(data.product) : null;
}

/* -------------------------------- Cart -------------------------------- */

const CART_FIELDS = `
  id checkoutUrl totalQuantity
  cost { subtotalAmount { ${MONEY} } }
  lines(first: 100) {
    nodes {
      id quantity
      cost { totalAmount { ${MONEY} } }
      merchandise {
        ... on ProductVariant {
          id title
          price { ${MONEY} }
          image { ${IMAGE} }
          product { handle title }
        }
      }
    }
  }
`;

interface RawCart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: Money };
  lines: {
    nodes: {
      id: string;
      quantity: number;
      cost: { totalAmount: Money };
      merchandise: {
        id: string;
        title: string;
        price: Money;
        image: ShopImage | null;
        product: { handle: string; title: string };
      };
    }[];
  };
}

function mapCart(raw: RawCart): Cart {
  const lines: CartLine[] = raw.lines.nodes.map((line) => ({
    id: line.id,
    quantity: line.quantity,
    total: line.cost.totalAmount,
    variantId: line.merchandise.id,
    variantTitle: line.merchandise.title,
    productHandle: line.merchandise.product.handle,
    productTitle: line.merchandise.product.title,
    image: line.merchandise.image,
    unitPrice: line.merchandise.price,
  }));

  return {
    id: raw.id,
    checkoutUrl: raw.checkoutUrl,
    totalQuantity: raw.totalQuantity,
    subtotal: raw.cost.subtotalAmount,
    lines,
  };
}

interface CartPayload {
  cart: RawCart | null;
  userErrors: { message: string }[];
}

function unwrapCart(payload: CartPayload): Cart {
  if (payload.userErrors.length) throw new Error(payload.userErrors.map((e) => e.message).join("; "));
  if (!payload.cart) throw new Error("Cart not found.");
  return mapCart(payload.cart);
}

export async function getCart(cartId: string): Promise<Cart | null> {
  const data = await storefront<{ cart: RawCart | null }>(
    `query Cart($id: ID!) { cart(id: $id) { ${CART_FIELDS} } }`,
    { id: cartId }
  );
  return data.cart ? mapCart(data.cart) : null;
}

export async function addToCart(cartId: string | undefined, variantId: string, quantity: number): Promise<Cart> {
  const lines = [{ merchandiseId: variantId, quantity }];

  if (cartId && (await getCart(cartId))) {
    const data = await storefront<{ cartLinesAdd: CartPayload }>(
      `mutation Add($cartId: ID!, $lines: [CartLineInput!]!) {
        cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ${CART_FIELDS} } userErrors { message } }
      }`,
      { cartId, lines }
    );
    return unwrapCart(data.cartLinesAdd);
  }

  const data = await storefront<{ cartCreate: CartPayload }>(
    `mutation Create($lines: [CartLineInput!]) {
      cartCreate(input: { lines: $lines }) { cart { ${CART_FIELDS} } userErrors { message } }
    }`,
    { lines }
  );
  return unwrapCart(data.cartCreate);
}

export async function updateCartLine(cartId: string, lineId: string, quantity: number): Promise<Cart> {
  const data = await storefront<{ cartLinesUpdate: CartPayload }>(
    `mutation Update($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { ${CART_FIELDS} } userErrors { message } }
    }`,
    { cartId, lines: [{ id: lineId, quantity }] }
  );
  return unwrapCart(data.cartLinesUpdate);
}

export async function removeCartLine(cartId: string, lineId: string): Promise<Cart> {
  const data = await storefront<{ cartLinesRemove: CartPayload }>(
    `mutation Remove($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) { cart { ${CART_FIELDS} } userErrors { message } }
    }`,
    { cartId, lineIds: [lineId] }
  );
  return unwrapCart(data.cartLinesRemove);
}
