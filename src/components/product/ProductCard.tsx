"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { useWishlist } from "@/context/wishlist-context";
import { cn } from "@/lib/utils";
import { productImageAlt } from "@/lib/product-display";

type Props = {
  product: Product;
  onQuickView?: (p: Product) => void;
  priority?: boolean;
};

export function ProductCard({ product, onQuickView, priority }: Props) {
  const { toggle, has } = useWishlist();
  const liked = has(product.id);

  return (
    <motion.article
      layout
      className="group relative flex flex-col"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
    >
      <Link
        href={`/product/${product.slug}`}
        title={product.name}
        className="relative mx-auto w-full max-w-[200px] overflow-hidden rounded-xl bg-beige/50 sm:max-w-[220px] lg:max-w-[200px]"
      >
        <div className="relative aspect-[3/4] w-full max-h-[240px] sm:max-h-[260px]">
          <Image
            src={product.images[0]}
            alt={productImageAlt(product.name, 0, product.images.length)}
            fill
            sizes="(max-width:768px) 45vw, 180px"
            className="object-cover transition duration-700 group-hover:scale-105"
            priority={priority}
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-matte/50 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />

        {product.isNew && (
          <span className="absolute left-3 top-3 rounded-full bg-background px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-matte">
            New
          </span>
        )}
        {product.isLimited && (
          <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-matte">
            Limited
          </span>
        )}
        {product.stockLevel === "low_stock" && (
          <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 text-[10px] uppercase tracking-wider text-matte">
            Low stock
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 flex translate-y-full gap-2 p-2 transition group-hover:translate-y-0">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView?.(product);
            }}
            className="pointer-events-auto flex-1 rounded-full bg-background py-2 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-matte shadow-lg"
          >
            Quick view
          </button>
        </div>
      </Link>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            href={`/product/${product.slug}`}
            className="text-sm font-medium leading-snug hover:text-gold"
          >
            {product.name}
          </Link>
          <p className="mt-0.5 text-xs text-muted">{product.collection}</p>
        </div>
        <button
          type="button"
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggle(product.id)}
          className={cn(
            "shrink-0 rounded-full p-2 transition",
            liked ? "text-gold" : "text-muted hover:text-gold",
          )}
        >
          <HeartSm />
        </button>
      </div>

      <div className="mt-1.5 flex items-baseline gap-2">
        <span className="font-[family-name:var(--font-playfair)] text-base">
          GH₵ {product.price.toLocaleString()}
        </span>
        {product.compareAtPrice && (
          <span className="text-xs text-muted line-through">
            GH₵ {product.compareAtPrice.toLocaleString()}
          </span>
        )}
      </div>
    </motion.article>
  );
}

function HeartSm() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12.1 20.1s-6.5-4.35-9.2-8.2C.8 9.2 2.3 5 6.2 5c2.2 0 3.9 1.3 5 2.8 1.1-1.5 2.8-2.8 5-2.8 3.9 0 5.4 4.2 3.3 6.9-2.7 3.85-9.2 8.2-9.2 8.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
