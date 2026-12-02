import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ShopImage } from "@/types/shop";

interface ProductImageProps {
  image: ShopImage | null;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** Sunken Win95 picture well; falls back to a placeholder when a product has no image. */
export default function ProductImage({ image, alt, sizes, priority, className }: ProductImageProps) {
  return (
    <div className={cn("w95-sunken relative aspect-square w-full overflow-hidden", className)}>
      {image ? (
        <Image
          src={image.url}
          alt={image.altText ?? alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-center text-xs text-[#808080]">
          <span>
            ▫
            <br />
            No image
          </span>
        </div>
      )}
    </div>
  );
}
