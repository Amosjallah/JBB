"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import {
  getAiRecommendations,
  getCompleteTheLook,
  getRelatedProducts,
  getReviewsForProduct,
} from "@/lib/products";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductCard } from "@/components/product/ProductCard";
import { useCart } from "@/context/cart-context";
import { cn } from "@/lib/utils";

type Props = { product: Product };

export function ProductDetailClient({ product }: Props) {
  const { addItem } = useCart();
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [qty, setQty] = useState(1);

  const related = useMemo(() => getRelatedProducts(product), [product]);
  const complete = useMemo(() => getCompleteTheLook(product), [product]);
  const ai = useMemo(() => getAiRecommendations(product), [product]);
  const reviews = useMemo(() => getReviewsForProduct(product.slug), [product.slug]);

  function handleAdd() {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      size,
      color,
      quantity: qty,
    });
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} alt={product.name} />

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">
            {product.collection}
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl md:text-5xl">
            {product.name}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <span className="font-[family-name:var(--font-playfair)] text-3xl">
              GH₵ {product.price.toLocaleString()}
            </span>
            {product.compareAtPrice && (
              <span className="text-lg text-muted line-through">
                GH₵ {product.compareAtPrice.toLocaleString()}
              </span>
            )}
            <span className="rounded-full bg-beige px-3 py-1 text-xs text-muted">
              ★ {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          <p className="mt-8 text-base leading-relaxed text-muted">
            {product.description}
          </p>

          <div className="mt-10 space-y-8 border-t border-border pt-10">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-muted">
                Color
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.name)}
                    className={cn(
                      "flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition",
                      color === c.name
                        ? "border-matte bg-matte text-background"
                        : "border-border hover:border-gold",
                    )}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-black/10"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-muted">
                Size
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={cn(
                      "min-w-[3rem] rounded-full border px-4 py-2 text-sm transition",
                      size === s
                        ? "border-matte bg-matte text-background"
                        : "border-border hover:border-gold",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-muted">
                Quantity
              </p>
              <div className="mt-3 inline-flex items-center rounded-full border border-border">
                <button
                  type="button"
                  className="px-4 py-2 text-lg"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span className="min-w-[3rem] text-center text-sm">{qty}</span>
                <button
                  type="button"
                  className="px-4 py-2 text-lg"
                  onClick={() => setQty((q) => q + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={handleAdd}
              disabled={product.stockLevel === "sold_out"}
              className="flex h-14 w-full items-center justify-center rounded-full bg-matte text-sm font-semibold uppercase tracking-[0.25em] text-background disabled:opacity-40"
            >
              {product.stockLevel === "sold_out" ? "Sold out" : "Add to cart"}
            </motion.button>

            <div className="rounded-3xl border border-gold/40 bg-beige/30 p-6">
              <p className="text-xs uppercase tracking-[0.25em] text-gold">
                Virtual styling · Concept
              </p>
              <p className="mt-2 text-sm text-muted">
                Book a 20-minute virtual session — we&apos;ll pair this piece with
                three Empire-approved outfits tailored to your lifestyle.
              </p>
              <button
                type="button"
                className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] underline-offset-4 hover:underline"
              >
                Request session (WhatsApp concierge)
              </button>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-24 border-t border-border pt-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">
              AI style match
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl">
              Recommended for your taste profile
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted">
              Our style engine cross-references silhouette, materials, and price
              proximity — inspired by leading luxury marketplaces.
            </p>
          </div>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {ai.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-16">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">
          Complete the look
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl">
          Three pieces to finish the fit
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {complete.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-16">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">
          You may also like
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl">
          Related products
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-16">
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl">
          Customer reviews
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <article
              key={r.id}
              className="rounded-3xl border border-border bg-card p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-medium">{r.author}</p>
                {r.verified && (
                  <span className="text-[10px] uppercase tracking-wider text-gold">
                    Verified
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs text-muted">{r.date}</p>
              <p className="mt-3 font-[family-name:var(--font-playfair)] text-lg">
                {r.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.body}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-16 text-center">
        <Link
          href="/shop"
          className="text-sm uppercase tracking-[0.25em] text-muted hover:text-foreground"
        >
          ← Back to shop
        </Link>
      </div>
    </div>
  );
}
