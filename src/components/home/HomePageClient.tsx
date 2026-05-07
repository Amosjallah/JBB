"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS } from "@/lib/products";
import { INSTAGRAM_GRID } from "@/lib/content";
import { siteImage } from "@/lib/site-images";
import { ProductCard } from "@/components/product/ProductCard";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import { FlashSaleBanner } from "@/components/home/FlashSaleBanner";
import type { Product } from "@/lib/types";
import { useUser } from "@/context/user-context";

const heroSlides = [
  {
    src: siteImage(82, 1920),
    alt: "Men's editorial fashion",
    label: "Men",
    href: "/men",
  },
  {
    src: siteImage(83, 1920),
    alt: "Women's editorial fashion",
    label: "Women",
    href: "/women",
  },
];

const testimonials = [
  {
    quote:
      "The tailoring on the blazer is insane. JBB feels global — Accra energy with runway polish.",
    name: "Kwame · Osu",
  },
  {
    quote:
      "Finally a brand that understands elevated streetwear without the ridiculous wait times.",
    name: "Yasmine · East Legon",
  },
  {
    quote:
      "Quality that lasts. My linen set gets compliments weekly — worth every cedi.",
    name: "Naa · Labadi",
  },
];

export function HomePageClient() {
  const { loyaltyPoints } = useUser();
  const [heroIndex, setHeroIndex] = useState(0);
  const [qv, setQv] = useState<Product | null>(null);
  const [qvOpen, setQvOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setHeroIndex((i) => (i + 1) % heroSlides.length);
    }, 8000);
    return () => clearInterval(id);
  }, []);

  const newArrivals = useMemo(
    () => PRODUCTS.filter((p) => p.isNew || p.tags.includes("new-arrivals")).slice(0, 4),
    [],
  );
  const mens = useMemo(
    () =>
      PRODUCTS.filter((p) => p.gender === "men" || p.gender === "unisex").slice(0, 4),
    [],
  );
  const womens = useMemo(
    () =>
      PRODUCTS.filter((p) => p.gender === "women" || p.gender === "unisex").slice(0, 4),
    [],
  );
  const bestsellers = useMemo(
    () => PRODUCTS.filter((p) => p.tags.includes("bestsellers")).slice(0, 4),
    [],
  );
  const limited = useMemo(
    () => PRODUCTS.filter((p) => p.isLimited).slice(0, 4),
    [],
  );

  function openQuickView(p: Product) {
    setQv(p);
    setQvOpen(true);
  }

  return (
    <>
      <section className="relative min-h-[92vh] overflow-hidden bg-matte">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <Image
              src={heroSlides[heroIndex].src}
              alt={heroSlides[heroIndex].alt}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-matte via-matte/55 to-matte/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-matte/90 via-transparent to-matte/30" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-[1400px] flex-col justify-end px-4 pb-16 pt-28 md:px-8 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <p className="text-xs uppercase tracking-[0.45em] text-gold">
              JBB Empire
            </p>
            <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-5xl leading-[1.05] text-background md:text-7xl">
              Style Beyond Ordinary
            </h1>
            <p className="mt-6 max-w-xl text-lg text-background/85 md:text-xl">
              Premium Ready-Made Fashion For Men & Women
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/men"
                className="inline-flex h-14 min-w-[160px] items-center justify-center rounded-full bg-background px-8 text-sm font-semibold uppercase tracking-[0.25em] text-matte transition hover:bg-gold"
              >
                Shop Men
              </Link>
              <Link
                href="/women"
                className="inline-flex h-14 min-w-[160px] items-center justify-center rounded-full border border-background/40 bg-transparent px-8 text-sm font-semibold uppercase tracking-[0.25em] text-background backdrop-blur-sm transition hover:border-gold hover:text-gold"
              >
                Shop Women
              </Link>
            </div>
            <div className="mt-12 flex items-center gap-3">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Hero slide ${i + 1}`}
                  onClick={() => setHeroIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === heroIndex ? "w-10 bg-gold" : "w-4 bg-background/40"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-border bg-card py-6">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-4 md:px-8">
          <p className="text-sm text-muted">
            <span className="font-medium text-foreground">Empire Rewards:</span>{" "}
            You have{" "}
            <span className="text-gold">{loyaltyPoints} pts</span> — redeem at
            checkout on orders GH₵ 300+.
          </p>
          <Link
            href="/account"
            className="text-xs uppercase tracking-[0.2em] text-foreground underline-offset-4 hover:underline"
          >
            View perks
          </Link>
        </div>
      </section>

      <FlashSaleBanner />

      <ProductSection
        eyebrow="Fresh drops"
        title="New arrivals"
        subtitle="Just landed — limited runs and seasonal essentials."
        products={newArrivals}
        href="/shop?category=new-arrivals"
        onQuickView={openQuickView}
      />

      <section className="bg-beige/35 py-20">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">
                Trending collections
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl md:text-5xl">
                The rotation everyone&apos;s wearing
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm uppercase tracking-[0.25em] text-muted hover:text-foreground"
            >
              View all →
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Night Shift Street",
                desc: "Technical shells, cargos, and chrome-detail hoodies.",
                img: siteImage(84, 900),
                href: "/shop?category=streetwear",
              },
              {
                title: "Ivory Editorial",
                desc: "Silk bias cuts, sculpted tops, and statement jewelry.",
                img: siteImage(85, 900),
                href: "/shop?category=luxury",
              },
              {
                title: "Everyday Premium",
                desc: "Soft tailoring and denim built for Accra humidity.",
                img: siteImage(86, 900),
                href: "/shop?category=casual",
              },
            ].map((c) => (
              <motion.div
                key={c.title}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl bg-matte"
              >
                <Link href={c.href} className="block">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={c.img}
                      alt={c.title}
                      fill
                      className="object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                      sizes="(max-width:768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-matte via-matte/30 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-8">
                    <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-background">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-sm text-background/75">{c.desc}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProductSection
        eyebrow="Men"
        title="Men&apos;s fashion"
        subtitle="Tailoring meets street — built for movement and presence."
        products={mens}
        href="/men"
        onQuickView={openQuickView}
      />

      <ProductSection
        eyebrow="Women"
        title="Women&apos;s fashion"
        subtitle="Silhouettes that photograph like editorials — real life approved."
        products={womens}
        href="/women"
        onQuickView={openQuickView}
      />

      <ProductSection
        eyebrow="Crowd favorites"
        title="Best sellers"
        subtitle="Community-loved fits with hundreds of five-star notes."
        products={bestsellers}
        href="/shop?category=bestsellers"
        onQuickView={openQuickView}
      />

      <ProductSection
        eyebrow="Rare stock"
        title="Limited edition styles"
        subtitle="Small-batch capsules — when they sell out, they&apos;re gone."
        products={limited}
        href="/shop?category=luxury"
        onQuickView={openQuickView}
      />

      <section className="border-y border-border bg-card py-20">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">
              Voices
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl">
              Loved by style obsessives
            </h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <motion.blockquote
                key={t.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-border bg-background p-8 shadow-sm"
              >
                <p className="text-lg leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-6 text-sm font-medium text-gold">
                  {t.name}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">
                @jbbempire
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl">
                Instagram fashion gallery
              </h2>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="text-sm uppercase tracking-[0.25em] text-muted hover:text-foreground"
            >
              Follow us →
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_GRID.map((src, i) => (
              <motion.div
                key={src}
                whileHover={{ scale: 1.03 }}
                className="relative aspect-square overflow-hidden rounded-2xl bg-beige/40"
              >
                <Image
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 50vw, 16vw"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-beige/40 py-20">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center px-4 text-center md:px-8">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">
            Newsletter
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-4xl md:text-5xl">
            First access to drops & private sales
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            Join the Empire list — weekly edits, styling notes, and loyalty
            surprises.
          </p>
          <form
            className="mt-10 flex w-full max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Welcome to the Empire list.");
            }}
          >
            <input
              required
              type="email"
              placeholder="Email address"
              className="h-14 flex-1 rounded-full border border-border bg-card px-6 text-sm outline-none focus:border-gold"
            />
            <button
              type="submit"
              className="h-14 rounded-full bg-matte px-10 text-sm font-semibold uppercase tracking-[0.2em] text-background"
            >
              Join
            </button>
          </form>
        </div>
      </section>

      <QuickViewModal
        product={qv}
        open={qvOpen}
        onClose={() => setQvOpen(false)}
      />
    </>
  );
}

function ProductSection({
  eyebrow,
  title,
  subtitle,
  products,
  href,
  onQuickView,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  products: Product[];
  href: string;
  onQuickView: (p: Product) => void;
}) {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl md:text-5xl">
              {title}
            </h2>
            <p className="mt-3 max-w-xl text-muted">{subtitle}</p>
          </div>
          <Link
            href={href}
            className="text-sm uppercase tracking-[0.25em] text-muted hover:text-foreground"
          >
            Shop collection →
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              onQuickView={onQuickView}
              priority={i < 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
