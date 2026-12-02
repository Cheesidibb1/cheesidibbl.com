import Link from "next/link";
import { formatPriceRange } from "@/lib/shop/format";
import type { ShopProduct } from "@/types/shop";
import ProductImage from "./product-image";

export default function ProductCard({ product }: { product: ShopProduct }) {
  return (
    <Link
      href={`/shop/${product.handle}`}
      className="group w95-window flex flex-col gap-3 p-3 text-black no-underline hover:bg-[#d4d0c8]"
    >
      <ProductImage
        image={product.featuredImage}
        alt={product.title}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 100vw"
      />
      <div className="flex flex-1 flex-col gap-1">
        <h3 className="text-base font-bold leading-snug group-hover:underline">{product.title}</h3>
        {product.productType ? <p className="text-xs text-[#4d4d4d]">{product.productType}</p> : null}
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="font-bold">{formatPriceRange(product)}</span>
        {product.availableForSale ? (
          <span className="w95-pill">In stock</span>
        ) : (
          <span className="w95-pill text-[#800000]">Sold out</span>
        )}
      </div>
    </Link>
  );
}
