"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useUser } from "@/context/user-context";

export default function AccountClient() {
  const { user, login, logout, loyaltyPoints, orders } = useUser();
  const searchParams = useSearchParams();
  const ordersFlag = searchParams.get("orders");

  const [email, setEmail] = useState("you@empire.style");
  const [name, setName] = useState("Empire Member");
  const [tab, setTab] = useState<"profile" | "orders" | "reviews">(
    ordersFlag ? "orders" : "profile",
  );

  const reviewsLeft = useMemo(() => 2, []);

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-14 md:px-8">
      <p className="text-xs uppercase tracking-[0.35em] text-gold">Account</p>
      <h1 className="mt-3 font-[family-name:var(--font-playfair)] text-5xl">
        Empire profile
      </h1>

      {!user ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-12 max-w-md rounded-3xl border border-border bg-card p-10 shadow-sm"
        >
          <p className="text-center text-sm text-muted">
            Demo sign-in — no password stored. Your wishlist & cart stay on-device.
          </p>
          <label className="mt-6 block text-xs uppercase tracking-[0.2em] text-muted">
            Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 h-12 w-full rounded-full border border-border px-4 text-sm outline-none focus:border-gold"
            />
          </label>
          <label className="mt-4 block text-xs uppercase tracking-[0.2em] text-muted">
            Email
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 h-12 w-full rounded-full border border-border px-4 text-sm outline-none focus:border-gold"
            />
          </label>
          <button
            type="button"
            onClick={() => login(email, name)}
            className="mt-8 flex h-12 w-full items-center justify-center rounded-full bg-matte text-sm font-semibold uppercase tracking-[0.2em] text-background"
          >
            Enter Empire
          </button>
        </motion.div>
      ) : (
        <div className="mt-12 grid gap-10 lg:grid-cols-4">
          <aside className="rounded-3xl border border-border bg-card p-6 lg:col-span-1">
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-xs text-muted">{user.email}</p>
            <div className="mt-6 rounded-2xl border border-gold/40 bg-beige/40 p-4 text-xs">
              <p className="font-semibold text-foreground">Loyalty tier · Gold</p>
              <p className="mt-2 text-muted">
                {loyaltyPoints} points — redeem at checkout on GH₵ 300+.
              </p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="mt-6 text-xs uppercase tracking-[0.2em] text-muted hover:text-foreground"
            >
              Sign out
            </button>
          </aside>

          <div className="lg:col-span-3">
            <div className="flex flex-wrap gap-2 border-b border-border pb-4">
              {(
                [
                  ["profile", "Profile"],
                  ["orders", "Order history"],
                  ["reviews", "Product reviews"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.2em] ${
                    tab === id
                      ? "bg-matte text-background"
                      : "bg-beige/50 text-muted hover:text-foreground"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {tab === "profile" && (
              <div className="mt-8 rounded-3xl border border-border bg-card p-8">
                <h2 className="font-[family-name:var(--font-playfair)] text-2xl">
                  Profile & preferences
                </h2>
                <p className="mt-4 text-sm text-muted">
                  Inventory holds are conceptual — connect ERP or Shopify for live stock.
                  Saved sizes & shipping defaults would live here in production.
                </p>
              </div>
            )}

            {tab === "orders" && (
              <div className="mt-8 space-y-4">
                {orders.map((o) => (
                  <div
                    key={o.id}
                    className="rounded-3xl border border-border bg-card p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="font-medium">{o.id}</p>
                        <p className="text-xs text-muted">{o.date}</p>
                      </div>
                      <span className="rounded-full bg-beige/60 px-3 py-1 text-xs uppercase tracking-wider">
                        {o.status}
                      </span>
                      <p className="font-[family-name:var(--font-playfair)] text-xl">
                        GH₵ {o.total.toLocaleString()}
                      </p>
                    </div>
                    <ul className="mt-4 text-sm text-muted">
                      {o.items.map((i) => (
                        <li key={i.name}>
                          {i.name} × {i.qty}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {tab === "reviews" && (
              <div className="mt-8 rounded-3xl border border-border bg-card p-8">
                <h2 className="font-[family-name:var(--font-playfair)] text-2xl">
                  Your reviews
                </h2>
                <p className="mt-4 text-sm text-muted">
                  You can leave {reviewsLeft} verified reviews this season — product
                  detail pages host the full submission flow.
                </p>
                <Link
                  href="/shop"
                  className="mt-6 inline-flex text-sm font-semibold uppercase tracking-[0.2em] text-gold"
                >
                  Browse to review →
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
