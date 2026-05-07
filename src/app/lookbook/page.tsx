import Image from "next/image";
import Link from "next/link";
import { LOOKBOOK_IMAGES } from "@/lib/content";

export default function LookbookPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 md:px-8">
      <header className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">Lookbook</p>
        <h1 className="mt-3 font-[family-name:var(--font-playfair)] text-5xl md:text-6xl">
          Season XXVI — Accra chroma
        </h1>
        <p className="mt-4 text-muted">
          Editorial layouts with premium placeholder imagery — cinematic crops inspired by
          luxury campaigns.
        </p>
      </header>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LOOKBOOK_IMAGES.map((src, i) => (
          <div
            key={src}
            className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-beige/40"
          >
            <Image
              src={src}
              alt={`Look ${i + 1}`}
              fill
              className="object-cover"
              sizes="(max-width:768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-matte/70 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-6 left-6 text-background">
              <p className="text-xs uppercase tracking-[0.35em]">Look {i + 1}</p>
              <p className="font-[family-name:var(--font-playfair)] text-2xl">
                Empire editorial
              </p>
            </div>
          </div>
        ))}
      </div>

      <section className="mt-24 border-t border-border pt-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">
              Community uploads
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-4xl">
              Customer outfit gallery
            </h2>
            <p className="mt-3 max-w-xl text-muted">
              Concept module — shoppers upload fits tagged #JBBEmpire. Moderation &
              rewards hooks tie into loyalty.
            </p>
          </div>
          <button
            type="button"
            className="h-12 rounded-full border border-matte px-8 text-sm font-semibold uppercase tracking-[0.2em]"
          >
            Upload (coming soon)
          </button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-dashed border-border bg-beige/30"
            >
              <div className="absolute inset-0 flex items-center justify-center text-sm text-muted">
                Outfit slot {n}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-16 text-center">
        <Link
          href="/shop"
          className="inline-flex h-12 items-center justify-center rounded-full bg-matte px-10 text-sm font-semibold uppercase tracking-[0.2em] text-background"
        >
          Shop the looks
        </Link>
      </div>
    </div>
  );
}
