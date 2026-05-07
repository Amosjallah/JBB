"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { productImageAlt } from "@/lib/product-display";

type Props = {
  product: Product | null;
  open: boolean;
  onClose: () => void;
};

export function QuickViewModal({ product, open, onClose }: Props) {
  if (!product) return null;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close"
            className="fixed inset-0 z-[100] bg-matte/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ type: "spring", damping: 26 }}
            className="fixed left-1/2 top-1/2 z-[110] w-[min(92vw,960px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl bg-card shadow-2xl"
          >
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-[3/4] bg-beige/40 md:aspect-auto md:min-h-[420px]">
                <Image
                  src={product.images[0]}
                  alt={productImageAlt(product.name, 0, product.images.length)}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-12">
                <p className="text-xs uppercase tracking-[0.25em] text-gold">
                  {product.collection}
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl md:text-4xl">
                  {product.name}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {product.shortDescription}
                </p>
                <div className="mt-6 flex items-baseline gap-3">
                  <span className="font-[family-name:var(--font-playfair)] text-2xl">
                    GH₵ {product.price.toLocaleString()}
                  </span>
                  {product.compareAtPrice && (
                    <span className="text-muted line-through">
                      GH₵ {product.compareAtPrice.toLocaleString()}
                    </span>
                  )}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={onClose}
                    className="inline-flex h-12 flex-1 min-w-[160px] items-center justify-center rounded-full bg-matte text-sm font-semibold uppercase tracking-[0.2em] text-background"
                  >
                    Full details
                  </Link>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex h-12 flex-1 min-w-[120px] items-center justify-center rounded-full border border-border text-sm uppercase tracking-[0.2em]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
