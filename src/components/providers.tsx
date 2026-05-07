"use client";

import { CartProvider } from "@/context/cart-context";
import { UserProvider } from "@/context/user-context";
import { WishlistProvider } from "@/context/wishlist-context";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <UserProvider>
      <WishlistProvider>
        <CartProvider>{children}</CartProvider>
      </WishlistProvider>
    </UserProvider>
  );
}
