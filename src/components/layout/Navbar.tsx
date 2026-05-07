"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND } from "@/lib/constants";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { CartDrawer } from "./CartDrawer";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/men", label: "Men" },
  { href: "/women", label: "Women" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const { ids } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const wishCount = ids.size;

  const active = useMemo(
    () => (href: string) =>
      href === "/"
        ? pathname === "/"
        : pathname.startsWith(href),
    [pathname],
  );

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    if (q) router.push(`/shop?q=${encodeURIComponent(q)}`);
    else router.push("/shop");
  }

  return (
    <>
      <header className="sticky top-0 z-[60] border-b border-border/80 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 md:px-8">
          <Link
            href="/"
            className="group flex items-center gap-2 shrink-0"
          >
            <span className="font-[family-name:var(--font-playfair)] text-xl font-semibold tracking-[0.08em] md:text-2xl">
              JBB
              <span className="text-gold"> Empire</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "text-sm uppercase tracking-[0.2em] transition-colors hover:text-gold",
                  active(l.href) ? "text-foreground" : "text-muted",
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 md:gap-3">
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="rounded-full p-2.5 text-foreground transition hover:bg-beige/80"
            >
              <SearchIcon />
            </button>
            <Link
              href="/account"
              className="hidden sm:inline-flex rounded-full p-2.5 text-foreground transition hover:bg-beige/80"
              aria-label="Account"
            >
              <UserIcon />
            </Link>
            <Link
              href="/shop?wishlist=1"
              className="relative rounded-full p-2.5 text-foreground transition hover:bg-beige/80"
              aria-label="Wishlist"
            >
              <HeartIcon />
              {wishCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-matte">
                  {wishCount > 9 ? "9+" : wishCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative rounded-full p-2.5 text-foreground transition hover:bg-beige/80"
              aria-label="Cart"
            >
              <BagIcon />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-matte px-1 text-[10px] font-semibold text-background">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </button>

            <button
              type="button"
              className="lg:hidden rounded-full p-2.5 text-foreground"
              aria-label="Menu"
              onClick={() => setMobileOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-matte/60 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ type: "spring", damping: 26 }}
              className="mx-auto mt-24 max-w-xl px-4"
              onClick={(e) => e.stopPropagation()}
            >
              <form
                onSubmit={submitSearch}
                className="flex overflow-hidden rounded-full border border-border bg-card shadow-2xl"
              >
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search pieces, drops, edits..."
                  className="flex-1 bg-transparent px-6 py-4 text-sm outline-none placeholder:text-muted"
                />
                <button
                  type="submit"
                  className="bg-matte px-6 text-sm font-medium uppercase tracking-wider text-background"
                >
                  Go
                </button>
              </form>
              <p className="mt-3 text-center text-xs text-background/90">
                Try “streetwear”, “linen”, or “gold”
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-matte/50 lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28 }}
              className="absolute right-0 top-0 flex h-full w-[min(100%,380px)] flex-col bg-background shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <span className="font-[family-name:var(--font-playfair)] text-lg">
                  Menu
                </span>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full p-2 hover:bg-beige"
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="flex flex-1 flex-col gap-1 overflow-y-auto p-4 scrollbar-thin">
                {navLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm uppercase tracking-[0.2em] hover:bg-beige/80"
                  >
                    {l.label}
                  </Link>
                ))}
                <Link
                  href="/blog"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm uppercase tracking-[0.2em] hover:bg-beige/80"
                >
                  Journal
                </Link>
                <Link
                  href="/lookbook"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm uppercase tracking-[0.2em] hover:bg-beige/80"
                >
                  Lookbook
                </Link>
              </div>
              <div className="border-t border-border p-4">
                <p className="text-xs text-muted">{BRAND.location}</p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm9 2-4.35-4.35"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12.1 20.1s-6.5-4.35-9.2-8.2C.8 9.2 2.3 5 6.2 5c2.2 0 3.9 1.3 5 2.8 1.1-1.5 2.8-2.8 5-2.8 3.9 0 5.4 4.2 3.3 6.9-2.7 3.85-9.2 8.2-9.2 8.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 7h12l1 14H5L6 7Zm3-3h6l1 3H8l1-3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-8 9a8 8 0 0 1 16 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}
