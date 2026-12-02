import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/shop/add-to-cart";
import CartButton from "@/components/shop/cart-button";
import ProductImage from "@/components/shop/product-image";
import { getShopProduct, isShopConfigured } from "@/lib/shop/shopify";

export const revalidate = 60;

type Params = Promise<{ handle: string }>;

async function loadProduct(handle: string) {
  if (!isShopConfigured()) return null;
  try {
    return await getShopProduct(handle);
  } catch (error) {
    console.error("[shop] failed to load product", handle, error);
    return null;
  }
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { handle } = await params;
  const product = await loadProduct(handle);
  if (!product) return { title: "Product not found" };

  return {
    title: product.title,
    description: product.description.slice(0, 160),
    openGraph: product.featuredImage ? { images: [product.featuredImage.url] } : undefined,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { handle } = await params;
  const product = await loadProduct(handle);
  if (!product) notFound();

  const gallery = product.images.length ? product.images : product.featuredImage ? [product.featuredImage] : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link href="/shop" className="w95-btn">
          ← Back to shop
        </Link>
        <CartButton />
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <ProductImage
            image={gallery[0] ?? null}
            alt={product.title}
            sizes="(min-width: 768px) 50vw, 100vw"
            priority
          />
          {gallery.length > 1 ? (
            <ul className="grid grid-cols-4 gap-2">
              {gallery.slice(1, 5).map((image) => (
                <li key={image.url}>
                  <ProductImage image={image} alt={product.title} sizes="12vw" />
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="flex flex-col gap-5">
          <div>
            {product.productType ? <p className="mb-1 text-xs uppercase text-[#4d4d4d]">{product.productType}</p> : null}
            <h1 className="text-3xl font-bold">{product.title}</h1>
          </div>

          <AddToCart variants={product.variants} />

          {product.description ? (
            <section className="w95-sunken p-4" aria-label="Description">
              <p className="whitespace-pre-line text-sm leading-6">{product.description}</p>
            </section>
          ) : null}

          <p className="text-xs text-[#4d4d4d]">Ships physically. Shipping and taxes are calculated at checkout.</p>
        </div>
      </div>
    </div>
  );
}
