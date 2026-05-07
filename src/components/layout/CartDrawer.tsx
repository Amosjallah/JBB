"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCart, cartLineKey } from "@/context/cart-context";
import { cn } from "@/lib/utils";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function CartDrawer({ open, onClose }: Props) {
  const { lines, subtotal, updateQty, removeLine } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close cart overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-matte/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30 }}
            className="fixed right-0 top-0 z-[90] flex h-full w-full max-w-md flex-col bg-background shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <span className="font-[family-name:var(--font-playfair)] text-xl tracking-wide">
                Your bag
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 hover:bg-beige/80"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-4">
              {lines.length === 0 ? (
                <p className="mt-10 text-center text-sm text-muted">
                  Your bag is empty — explore new arrivals.
                </p>
              ) : (
                <ul className="flex flex-col gap-6">
                  {lines.map((line) => {
                    const key = cartLineKey(line);
                    return (
                      <li key={key} className="flex gap-4">
                        <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-beige/40">
                          <Image
                            src={line.image}
                            alt={line.name}
                            fill
                            sizes="96px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/product/${line.slug}`}
                            onClick={onClose}
                            className="font-medium leading-snug hover:text-gold"
                          >
                            {line.name}
                          </Link>
                          <p className="mt-1 text-xs text-muted">
                            {line.color} · Size {line.size}
                          </p>
                          <p className="mt-2 text-sm">
                            GH₵ {line.price.toLocaleString()}
                          </p>
                          <div className="mt-3 flex items-center gap-3">
                            <div className="inline-flex items-center rounded-full border border-border">
                              <button
                                type="button"
                                className="px-3 py-1 text-lg leading-none"
                                onClick={() =>
                                  updateQty(key, line.quantity - 1)
                                }
                              >
                                −
                              </button>
                              <span className="min-w-[2rem] text-center text-sm">
                                {line.quantity}
                              </span>
                              <button
                                type="button"
                                className="px-3 py-1 text-lg leading-none"
                                onClick={() =>
                                  updateQty(key, line.quantity + 1)
                                }
                              >
                                +
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeLine(key)}
                              className="text-xs uppercase tracking-wider text-muted underline-offset-4 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="border-t border-border bg-background px-6 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Subtotal</span>
                <span className="font-[family-name:var(--font-playfair)] text-xl">
                  GH₵ {subtotal.toLocaleString()}
                </span>
              </div>
              <p className="mt-2 text-xs text-muted">
                Shipping & loyalty rewards calculated at checkout.
              </p>
              <Link
                href="/checkout"
                onClick={onClose}
                className={cn(
                  "mt-4 flex h-12 w-full items-center justify-center rounded-full bg-matte text-sm font-semibold uppercase tracking-[0.2em] text-background transition hover:bg-matte/90",
                  lines.length === 0 && "pointer-events-none opacity-40",
                )}
              >
                Checkout
              </Link>
              <Link
                href="/shop"
                onClick={onClose}
                className="mt-3 block text-center text-xs uppercase tracking-wider text-muted hover:text-foreground"
              >
                Continue shopping
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
