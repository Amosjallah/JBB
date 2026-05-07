"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export function FlashSaleBanner() {
  const [endTime] = useState(() => {
    const t = new Date();
    t.setHours(t.getHours() + 47);
    t.setMinutes(t.getMinutes() + 32);
    return t.getTime();
  });

  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const left = Math.max(0, endTime - now);
  const h = Math.floor(left / 3600000);
  const m = Math.floor((left % 3600000) / 60000);
  const s = Math.floor((left % 60000) / 1000);

  return (
    <section className="border-y border-gold/30 bg-matte text-background">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 px-4 py-10 md:flex-row md:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-gold">
            Flash edit
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl md:text-4xl">
            Midnight Luxe — up to 25% off
          </h2>
          <p className="mt-2 max-w-md text-sm text-background/75">
            Limited quantities on selvedge denim, silk dresses, and hero sneakers.
            Loyalty members earn double points.
          </p>
        </div>
        <div className="flex items-center gap-4">
          {[
            { label: "Hrs", v: h },
            { label: "Min", v: m },
            { label: "Sec", v: s },
          ].map((u) => (
            <motion.div
              key={u.label}
              className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/5"
              whileHover={{ scale: 1.05 }}
            >
              <span className="font-[family-name:var(--font-playfair)] text-2xl tabular-nums">
                {String(u.v).padStart(2, "0")}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-background/55">
                {u.label}
              </span>
            </motion.div>
          ))}
        </div>
        <Link
          href="/shop?category=bestsellers"
          className="inline-flex h-12 items-center justify-center rounded-full bg-gold px-8 text-sm font-semibold uppercase tracking-[0.2em] text-matte"
        >
          Shop the sale
        </Link>
      </div>
    </section>
  );
}
