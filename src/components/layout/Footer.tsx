"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { BRAND } from "@/lib/constants";

const quick = [
  { href: "/shop?category=new-arrivals", label: "New arrivals" },
  { href: "/shop?category=bestsellers", label: "Best sellers" },
  { href: "/men", label: "Men" },
  { href: "/women", label: "Women" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/blog", label: "Journal" },
];

export function Footer() {
  const [email, setEmail] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setEmail("");
    alert("Thanks — you're on the list.");
  }

  return (
    <footer className="border-t border-border bg-matte text-background">
      <div className="mx-auto max-w-[1400px] px-4 py-14 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-[family-name:var(--font-playfair)] text-2xl tracking-wide">
              JBB<span className="text-gold"> Empire</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-background/75">
              Premium ready-made fashion blending street energy with editorial
              polish — crafted for Accra and beyond.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold">
              Explore
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {quick.map((q) => (
                <li key={q.href}>
                  <Link
                    href={q.href}
                    className="text-background/85 transition hover:text-gold"
                  >
                    {q.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold">
              Visit
            </p>
            <p className="mt-4 text-sm leading-relaxed text-background/85">
              {BRAND.location}
              <br />
              <a href={`tel:${BRAND.phoneIntl}`} className="mt-2 inline-block hover:text-gold">
                {BRAND.phone}
              </a>
              <br />
              <a href={`mailto:${BRAND.email}`} className="hover:text-gold">
                {BRAND.email}
              </a>
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold">
              Newsletter
            </p>
            <p className="mt-4 text-sm text-background/75">
              Drops, private sales, and editorial stories — weekly.
            </p>
            <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="h-11 rounded-full border border-white/15 bg-white/5 px-4 text-sm text-background placeholder:text-background/40 outline-none focus:border-gold"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="h-11 rounded-full bg-gold text-sm font-semibold uppercase tracking-[0.2em] text-matte"
              >
                Subscribe
              </motion.button>
            </form>
            <div className="mt-6 flex gap-4">
              <a
                href={BRAND.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-background/70 hover:text-gold"
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                href={BRAND.social.twitter}
                target="_blank"
                rel="noreferrer"
                className="text-background/70 hover:text-gold"
                aria-label="Twitter"
              >
                X
              </a>
              <a
                href={BRAND.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="text-background/70 hover:text-gold"
                aria-label="Facebook"
              >
                FB
              </a>
              <a
                href={BRAND.social.tiktok}
                target="_blank"
                rel="noreferrer"
                className="text-background/70 hover:text-gold"
                aria-label="TikTok"
              >
                TT
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-background/55 md:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p className="text-center md:text-right">
            Designed for immersive fashion commerce — Ghana to the world.
          </p>
        </div>
      </div>
    </footer>
  );
}
