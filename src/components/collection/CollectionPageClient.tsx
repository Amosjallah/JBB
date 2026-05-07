"use client";

import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getByGenderAndCategory } from "@/lib/products";
import { MEN_SUBCATEGORIES, WOMEN_SUBCATEGORIES } from "@/lib/constants";
import { ProductCard } from "@/components/product/ProductCard";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import type { Product } from "@/lib/types";

function Inner({ gender }: { gender: "men" | "women" }) {
  const searchParams = useSearchParams();
  const cat = searchParams.get("cat") ?? "";
  const subs = gender === "men" ? MEN_SUBCATEGORIES : WOMEN_SUBCATEGORIES;

  const products = useMemo(
    () =>
      getByGenderAndCategory(
        gender,
        cat && cat !== "all" ? cat : undefined,
      ),
    [gender, cat],
  );

  const [qv, setQv] = useState<Product | null>(null);
  const [qvOpen, setQvOpen] = useState(false);

  const title = gender === "men" ? "Men's collection" : "Women's collection";
  const subtitle =
    gender === "men"
      ? "Shirts to sneakers — engineered for Accra heat and night moves."
      : "Dresses to accessories — editorial silhouettes for real life.";

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8">
      <header className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">
          {gender === "men" ? "Men" : "Women"}
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-playfair)] text-5xl md:text-6xl">
          {title}
        </h1>
        <p className="mt-4 text-muted">{subtitle}</p>
      </header>

      <div className="mt-10 flex flex-wrap gap-2">
        <Chip
          label="All"
          href={`/${gender}`}
          active={!cat || cat === "all"}
        />
        {subs.map((s) => (
          <Chip
            key={s}
            label={s}
            href={`/${gender}?cat=${encodeURIComponent(s)}`}
            active={cat === s}
          />
        ))}
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
        {products.map((p, i) => (
          <ProductCard
            key={p.id}
            product={p}
            priority={i < 4}
            onQuickView={(x) => {
              setQv(x);
              setQvOpen(true);
            }}
          />
        ))}
      </div>

      {products.length === 0 && (
        <p className="mt-16 text-center text-muted">
          Pieces incoming — browse{" "}
          <Link href="/shop" className="underline underline-offset-4">
            the full shop
          </Link>
          .
        </p>
      )}

      <QuickViewModal
        product={qv}
        open={qvOpen}
        onClose={() => setQvOpen(false)}
      />
    </div>
  );
}

function Chip({
  label,
  href,
  active,
}: {
  label: string;
  href: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.15em] transition ${
        active
          ? "border-matte bg-matte text-background"
          : "border-border bg-card text-muted hover:border-gold"
      }`}
    >
      {label}
    </Link>
  );
}

export function CollectionPageClient({
  gender,
}: {
  gender: "men" | "women";
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[40vh] items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-gold border-t-transparent" />
        </div>
      }
    >
      <Inner gender={gender} />
    </Suspense>
  );
}
