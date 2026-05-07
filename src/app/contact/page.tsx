"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BRAND, MAP_EMBED_URL } from "@/lib/constants";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-14 md:px-8 md:py-20">
      <header className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">Contact</p>
        <h1 className="mt-3 font-[family-name:var(--font-playfair)] text-5xl md:text-6xl">
          Let&apos;s style something extraordinary
        </h1>
        <p className="mt-4 text-muted">
          Concierge support for sizing, bulk orders, and collaborations — based in{" "}
          {BRAND.location}.
        </p>
      </header>

      <div className="mt-14 grid gap-14 lg:grid-cols-2">
        <motion.form
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={onSubmit}
          className="rounded-3xl border border-border bg-card p-8 shadow-sm"
        >
          <div className="grid gap-5">
            <label className="text-xs uppercase tracking-[0.2em] text-muted">
              Name
              <input
                required
                name="name"
                className="mt-2 h-12 w-full rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-gold"
              />
            </label>
            <label className="text-xs uppercase tracking-[0.2em] text-muted">
              Email
              <input
                required
                type="email"
                name="email"
                className="mt-2 h-12 w-full rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-gold"
              />
            </label>
            <label className="text-xs uppercase tracking-[0.2em] text-muted">
              Message
              <textarea
                required
                name="message"
                rows={5}
                className="mt-2 w-full rounded-3xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-gold"
              />
            </label>
          </div>
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="mt-8 flex h-12 w-full items-center justify-center rounded-full bg-matte text-sm font-semibold uppercase tracking-[0.2em] text-background"
          >
            Send message
          </motion.button>
          {sent && (
            <p className="mt-4 text-center text-sm text-gold">
              Received — our team replies within 24 hours.
            </p>
          )}
        </motion.form>

        <div className="flex flex-col gap-8">
          <div className="rounded-3xl border border-border bg-beige/40 p-8">
            <p className="text-xs uppercase tracking-[0.25em] text-muted">
              Studio & showroom
            </p>
            <p className="mt-4 text-lg font-medium">{BRAND.location}</p>
            <p className="mt-2 text-muted">
              Phone:{" "}
              <a href={`tel:${BRAND.phoneIntl}`} className="text-foreground hover:text-gold">
                {BRAND.phone}
              </a>
            </p>
            <p className="mt-2 text-muted">
              Email:{" "}
              <a href={`mailto:${BRAND.email}`} className="hover:text-gold">
                {BRAND.email}
              </a>
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white"
              >
                WhatsApp
              </a>
              <div className="flex gap-3 text-sm text-muted">
                <a href={BRAND.social.instagram} target="_blank" rel="noreferrer">
                  IG
                </a>
                <a href={BRAND.social.twitter} target="_blank" rel="noreferrer">
                  X
                </a>
                <a href={BRAND.social.facebook} target="_blank" rel="noreferrer">
                  FB
                </a>
                <a href={BRAND.social.tiktok} target="_blank" rel="noreferrer">
                  TT
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border shadow-sm">
            <iframe
              title="Map — Dawhenya, Greater Accra"
              src={MAP_EMBED_URL}
              className="h-72 w-full md:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <Link
            href="/shop"
            className="text-sm uppercase tracking-[0.25em] text-muted hover:text-foreground"
          >
            Continue to shop →
          </Link>
        </div>
      </div>
    </div>
  );
}
