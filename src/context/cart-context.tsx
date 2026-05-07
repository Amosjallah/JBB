"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartLine } from "@/lib/types";

type CartContextValue = {
  lines: CartLine[];
  addItem: (line: Omit<CartLine, "quantity"> & { quantity?: number }) => void;
  updateQty: (key: string, quantity: number) => void;
  removeLine: (key: string) => void;
  clear: () => void;
  subtotal: number;
  count: number;
};

const CartContext = createContext<CartContextValue | null>(null);

function lineKey(slug: string, size: string, color: string) {
  return `${slug}::${size}::${color}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("jbb-cart");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate cart after mount (avoid SSR/localStorage mismatch)
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("jbb-cart", JSON.stringify(lines));
  }, [lines]);

  const addItem = useCallback(
    (item: Omit<CartLine, "quantity"> & { quantity?: number }) => {
      const qty = item.quantity ?? 1;
      const key = lineKey(item.slug, item.size, item.color);
      setLines((prev) => {
        const idx = prev.findIndex(
          (l) => lineKey(l.slug, l.size, l.color) === key,
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
          return next;
        }
        return [...prev, { ...item, quantity: qty }];
      });
    },
    [],
  );

  const updateQty = useCallback((key: string, quantity: number) => {
    setLines((prev) =>
      prev
        .map((l) =>
          lineKey(l.slug, l.size, l.color) === key
            ? { ...l, quantity }
            : l,
        )
        .filter((l) => l.quantity > 0),
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((prev) =>
      prev.filter((l) => lineKey(l.slug, l.size, l.color) !== key),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const subtotal = useMemo(
    () => lines.reduce((s, l) => s + l.price * l.quantity, 0),
    [lines],
  );

  const count = useMemo(
    () => lines.reduce((s, l) => s + l.quantity, 0),
    [lines],
  );

  const value = useMemo(
    () => ({
      lines,
      addItem,
      updateQty,
      removeLine,
      clear,
      subtotal,
      count,
    }),
    [lines, addItem, updateQty, removeLine, clear, subtotal, count],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function cartLineKey(line: CartLine) {
  return lineKey(line.slug, line.size, line.color);
}
