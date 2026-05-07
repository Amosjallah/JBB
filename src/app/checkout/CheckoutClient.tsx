"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useCart, cartLineKey } from "@/context/cart-context";
import { useUser } from "@/context/user-context";
import { COUPONS } from "@/lib/constants";
import type { Order } from "@/lib/types";

export default function CheckoutClient() {
  const router = useRouter();
  const { lines, subtotal, clear } = useCart();
  const { addOrder, addLoyaltyPoints, loyaltyPoints } = useUser();
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState<string | null>(null);
  const [payMethod, setPayMethod] = useState<"paystack" | "momo">("paystack");
  const [processing, setProcessing] = useState(false);

  const discount = useMemo(() => {
    if (!applied) return 0;
    const c = COUPONS[applied];
    if (!c) return 0;
    return Math.round(subtotal * (c.discountPercent / 100));
  }, [applied, subtotal]);

  const total = Math.max(0, subtotal - discount);
  const pointsEarned = Math.floor(total / 10);

  function applyCoupon() {
    const code = coupon.trim().toUpperCase();
    if (COUPONS[code]) {
      setApplied(code);
    } else {
      alert("Invalid or expired code.");
    }
  }

  function handlePay() {
    if (lines.length === 0) return;
    setProcessing(true);
    setTimeout(() => {
      const order: Order = {
        id: `JBB-${Math.floor(10000 + Math.random() * 89999)}`,
        date: new Date().toISOString().slice(0, 10),
        total,
        status: "processing",
        items: lines.map((l) => ({ name: l.name, qty: l.quantity })),
      };
      addOrder(order);
      addLoyaltyPoints(pointsEarned);
      clear();
      setProcessing(false);
      router.push("/account?orders=1");
    }, 1200);
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl">
          Your bag is empty
        </h1>
        <p className="mt-4 text-muted">
          Add pieces to unlock secure checkout with Paystack & mobile money rails.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-matte px-8 text-sm font-semibold uppercase tracking-[0.2em] text-background"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-12 md:px-8">
      <p className="text-xs uppercase tracking-[0.35em] text-gold">Checkout</p>
      <h1 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl md:text-5xl">
        Secure payment
      </h1>
      <p className="mt-4 max-w-2xl text-muted">
        Encrypted Paystack integration & MTN Mobile Money — demo flow simulates a
        successful authorization.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-5">
        <div className="space-y-8 lg:col-span-3">
          <section className="rounded-3xl border border-border bg-card p-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl">
              Shipping details
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <input
                placeholder="First name"
                className="h-12 rounded-full border border-border px-4 text-sm outline-none focus:border-gold"
              />
              <input
                placeholder="Last name"
                className="h-12 rounded-full border border-border px-4 text-sm outline-none focus:border-gold"
              />
              <input
                placeholder="Phone"
                className="h-12 rounded-full border border-border px-4 text-sm outline-none focus:border-gold sm:col-span-2"
              />
              <input
                placeholder="Address line"
                className="h-12 rounded-full border border-border px-4 text-sm outline-none focus:border-gold sm:col-span-2"
              />
              <input
                placeholder="City"
                className="h-12 rounded-full border border-border px-4 text-sm outline-none focus:border-gold"
              />
              <input
                placeholder="Postal code"
                className="h-12 rounded-full border border-border px-4 text-sm outline-none focus:border-gold"
              />
            </div>
          </section>

          <section className="rounded-3xl border border-border bg-card p-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl">
              Discount coupons
            </h2>
            <p className="mt-2 text-sm text-muted">
              Try <span className="font-medium text-foreground">JBB10</span>,{" "}
              <span className="font-medium text-foreground">EMPIRE15</span>, or{" "}
              <span className="font-medium text-foreground">STREET5</span>.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Coupon code"
                className="h-12 flex-1 rounded-full border border-border px-4 text-sm outline-none focus:border-gold"
              />
              <button
                type="button"
                onClick={applyCoupon}
                className="h-12 rounded-full border border-matte px-6 text-sm font-semibold uppercase tracking-[0.15em]"
              >
                Apply
              </button>
            </div>
            {applied && COUPONS[applied] && (
              <p className="mt-4 text-sm text-gold">
                Applied {applied} — {COUPONS[applied].label}
              </p>
            )}
          </section>

          <section className="rounded-3xl border border-border bg-card p-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl">
              Payment method
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setPayMethod("paystack")}
                className={`rounded-full border px-6 py-3 text-sm uppercase tracking-[0.15em] ${
                  payMethod === "paystack"
                    ? "border-matte bg-matte text-background"
                    : "border-border"
                }`}
              >
                Paystack (card)
              </button>
              <button
                type="button"
                onClick={() => setPayMethod("momo")}
                className={`rounded-full border px-6 py-3 text-sm uppercase tracking-[0.15em] ${
                  payMethod === "momo"
                    ? "border-matte bg-matte text-background"
                    : "border-border"
                }`}
              >
                Mobile Money (MTN)
              </button>
            </div>
            <p className="mt-4 text-xs text-muted">
              {payMethod === "paystack"
                ? "Redirect-style Paystack modal — production hookup uses your public key."
                : "MoMo collects MSISDN & OTP — sandbox-ready for Ghana rails."}
            </p>
          </section>
        </div>

        <aside className="lg:col-span-2">
          <div className="sticky top-28 space-y-6 rounded-3xl border border-border bg-beige/40 p-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl">Summary</h2>
            <ul className="space-y-4">
              {lines.map((line) => (
                <li key={cartLineKey(line)} className="flex gap-4">
                  <div className="relative h-16 w-14 overflow-hidden rounded-xl bg-card">
                    <Image
                      src={line.image}
                      alt={line.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{line.name}</p>
                    <p className="text-xs text-muted">
                      {line.color} · {line.size} × {line.quantity}
                    </p>
                  </div>
                  <p className="text-sm">
                    GH₵ {(line.price * line.quantity).toLocaleString()}
                  </p>
                </li>
              ))}
            </ul>
            <div className="border-t border-border pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span>GH₵ {subtotal.toLocaleString()}</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span className="text-muted">Discount</span>
                <span>- GH₵ {discount.toLocaleString()}</span>
              </div>
              <div className="mt-4 flex items-center justify-between font-[family-name:var(--font-playfair)] text-2xl">
                <span>Total</span>
                <span>GH₵ {total.toLocaleString()}</span>
              </div>
            </div>
            <div className="rounded-2xl border border-gold/40 bg-card p-4 text-xs text-muted">
              Empire Rewards balance:{" "}
              <span className="font-semibold text-foreground">{loyaltyPoints} pts</span>
              <br />
              Earn ~{pointsEarned} pts on this order (concept — 1 pt per GH₵10).
            </div>
            <motion.button
              type="button"
              disabled={processing}
              whileTap={{ scale: 0.98 }}
              onClick={handlePay}
              className="flex h-14 w-full items-center justify-center rounded-full bg-matte text-sm font-semibold uppercase tracking-[0.25em] text-background disabled:opacity-50"
            >
              {processing ? "Processing…" : `Pay GH₵ ${total.toLocaleString()}`}
            </motion.button>
            <Link
              href="/shop"
              className="block text-center text-xs uppercase tracking-[0.2em] text-muted hover:text-foreground"
            >
              ← Back to shopping
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
