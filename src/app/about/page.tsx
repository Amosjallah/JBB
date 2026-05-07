import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/constants";
import { siteImage } from "@/lib/site-images";

export const metadata: Metadata = {
  title: "Our Story",
  description: `The vision behind ${BRAND.name} — modern fashion confidence from Ghana to the world.`,
};

export default function AboutPage() {
  return (
    <div>
      <section className="relative min-h-[55vh]">
        <Image
          src={siteImage(81, 1920)}
          alt="Fashion editorial"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-matte/30" />
        <div className="relative z-10 mx-auto flex min-h-[55vh] max-w-[1400px] items-end px-4 pb-16 md:px-8">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gold">About</p>
            <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-playfair)] text-5xl text-foreground md:text-6xl">
              Built for fashion confidence — rooted in modern African style culture.
            </h1>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 md:px-8">
        <p className="text-lg leading-relaxed text-muted">
          {BRAND.name} exists to make luxury-feeling fashion accessible without losing
          edge. We design ready-made pieces that move between studio shoots and sidewalk
          strolls — tailoring integrity with streetwear oxygen.
        </p>
        <p className="mt-8 text-lg leading-relaxed text-muted">
          Our vision is simple: empower self-expression through silhouette, texture,
          and proportion. Every drop explores{" "}
          <strong className="font-medium text-foreground">modern African fashion</strong>{" "}
          through a global lens — crafted for young adults who live boldly online and IRL.
        </p>
      </section>

      <section className="border-y border-border bg-card py-20">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-4 md:grid-cols-3 md:px-8">
          {[
            {
              title: "Affordable luxury fashion",
              body: "Premium fabrics and disciplined margins — luxury cues without fantasy pricing.",
            },
            {
              title: "Confidence-first styling",
              body: "Looks engineered to photograph well and live comfortably — especially in warm climates.",
            },
            {
              title: "Culture-forward drops",
              body: "Streetwear velocity meets editorial discipline — small batches, loud intent.",
            },
          ].map((b) => (
            <div key={b.title}>
              <h2 className="font-[family-name:var(--font-playfair)] text-2xl">{b.title}</h2>
              <p className="mt-4 text-muted">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 md:px-8">
        <h2 className="font-[family-name:var(--font-playfair)] text-4xl">
          The Empire promise
        </h2>
        <ul className="mt-8 space-y-4 text-muted">
          <li>— Transparent sizing guidance & responsive concierge support.</li>
          <li>— Loyalty rewards that compound as your wardrobe levels up.</li>
          <li>— Secure checkout with Paystack & mobile money pathways.</li>
        </ul>
        <Link
          href="/shop"
          className="mt-10 inline-flex h-12 items-center justify-center rounded-full bg-matte px-10 text-sm font-semibold uppercase tracking-[0.2em] text-background"
        >
          Shop the latest
        </Link>
      </section>
    </div>
  );
}
