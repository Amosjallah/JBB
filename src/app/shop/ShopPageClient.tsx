"use client";

import Link from "next/link";
import { useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { filterProducts } from "@/lib/products";
import { ProductCard } from "@/components/product/ProductCard";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import { SHOP_CATEGORIES } from "@/lib/constants";
import type { Product } from "@/lib/types";
import { useWishlist } from "@/context/wishlist-context";

function ShopInner() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? undefined;
  const category = searchParams.get("category") ?? "all";
  const wishOnly = searchParams.get("wishlist") === "1";
  const sort = searchParams.get("sort") ?? "popular";
  const { ids } = useWishlist();

  const [qv, setQv] = useState<Product | null>(null);
  const [qvOpen, setQvOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = filterProducts({ query: q, category, sort });
    if (wishOnly) {
      list = list.filter((p) => ids.has(p.id));
    }
    return list;
  }, [q, category, sort, wishOnly, ids]);

  const categoryLinks = [
    { id: "all", label: "All" },
    ...SHOP_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
  ];

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8">
      <header className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">Shop</p>
        <h1 className="mt-3 font-[family-name:var(--font-playfair)] text-5xl md:text-6xl">
          The Empire catalog
        </h1>
        <p className="mt-4 text-muted">
          Filter by edit, sort by heat or price, save favorites — built for fast,
          editorial browsing.
        </p>
      </header>

      <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside className="lg:w-64 lg:shrink-0">
          <p className="text-xs uppercase tracking-[0.25em] text-muted">
            Category
          </p>
          <nav className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:flex-nowrap">
            {categoryLinks.map((c) => (
              <CategoryChip
                key={c.id}
                active={
                  (c.id === "all" && (!category || category === "all")) ||
                  c.id === category
                }
                href={
                  c.id === "all"
                    ? `/shop${q ? `?q=${encodeURIComponent(q)}` : ""}`
                    : `/shop?category=${c.id}${q ? `&q=${encodeURIComponent(q)}` : ""}`
                }
                label={c.label}
              />
            ))}
          </nav>
          <div className="mt-10 border-t border-border pt-8">
            <p className="text-xs uppercase tracking-[0.25em] text-muted">
              Sort
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <SortLink
                label="Popularity"
                href={buildShopHref({ q, category, sort: "popular" })}
                active={sort === "popular"}
              />
              <SortLink
                label="Price — low to high"
                href={buildShopHref({ q, category, sort: "price-low" })}
                active={sort === "price-low"}
              />
              <SortLink
                label="Price — high to low"
                href={buildShopHref({ q, category, sort: "price-high" })}
                active={sort === "price-high"}
              />
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
            <p className="text-sm text-muted">
              {filtered.length} piece{filtered.length === 1 ? "" : "s"}
              {q ? ` matching “${q}”` : ""}
              {wishOnly ? " in your wishlist" : ""}
            </p>
          </div>

          {filtered.length === 0 ? (
            <p className="mt-16 text-center text-muted">
              Nothing here yet — adjust filters or explore new arrivals.
            </p>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
              {filtered.map((p, i) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onQuickView={(x) => {
                    setQv(x);
                    setQvOpen(true);
                  }}
                  priority={i < 3}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <QuickViewModal
        product={qv}
        open={qvOpen}
        onClose={() => setQvOpen(false)}
      />
    </div>
  );
}

function buildShopHref(opts: {
  q?: string;
  category?: string;
  sort?: string;
}) {
  const p = new URLSearchParams();
  if (opts.q) p.set("q", opts.q);
  if (opts.category && opts.category !== "all") p.set("category", opts.category);
  if (opts.sort && opts.sort !== "popular") p.set("sort", opts.sort);
  const s = p.toString();
  return s ? `/shop?${s}` : "/shop";
}

function CategoryChip({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.15em] transition lg:w-full lg:text-left ${
        active
          ? "border-matte bg-matte text-background"
          : "border-border bg-card text-muted hover:border-gold"
      }`}
    >
      {label}
    </Link>
  );
}

function SortLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`text-sm ${active ? "font-semibold text-foreground" : "text-muted hover:text-foreground"}`}
    >
      {label}
    </Link>
  );
}

export default function ShopPageClient() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[40vh] items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-gold border-t-transparent" />
        </div>
      }
    >
      <ShopInner />
    </Suspense>
  );
}
