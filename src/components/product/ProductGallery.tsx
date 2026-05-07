"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { productImageAlt } from "@/lib/product-display";

type Props = {
  images: string[];
  alt: string;
};

export function ProductGallery({ images, alt }: Props) {
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--zoom-x", `${x}%`);
      el.style.setProperty("--zoom-y", `${y}%`);
    },
    [],
  );

  return (
    <div className="flex flex-col gap-4 lg:flex-row-reverse lg:items-start">
      <div
        ref={containerRef}
        onMouseMove={onMove}
        className="group relative aspect-[3/4] w-full overflow-hidden rounded-3xl bg-beige/40 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:flex-1"
        style={
          {
            ["--zoom-x" as string]: "50%",
            ["--zoom-y" as string]: "50%",
          } as React.CSSProperties
        }
      >
        <motion.div
          className="absolute inset-0 scale-[1.35] transition-transform duration-500 ease-out group-hover:scale-[1.55]"
          style={{
            transformOrigin: "var(--zoom-x) var(--zoom-y)",
          }}
        >
          <Image
            src={images[active]}
            alt={productImageAlt(alt, active, images.length)}
            fill
            priority
            className="object-cover"
            sizes="(max-width:1024px) 100vw, 55vw"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-matte/40 to-transparent p-6 opacity-0 transition group-hover:opacity-100">
          <p className="text-xs uppercase tracking-[0.25em] text-background">
            Hover to explore fabric · Premium imagery
          </p>
        </div>
      </div>

      <div className="flex gap-3 lg:w-24 lg:flex-col">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              "relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl ring-2 ring-transparent transition lg:h-24 lg:w-full",
              i === active ? "ring-gold" : "opacity-70 hover:opacity-100",
            )}
          >
            <Image
              src={src}
              alt={productImageAlt(alt, i, images.length)}
              fill
              className="object-cover"
              sizes="80px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
