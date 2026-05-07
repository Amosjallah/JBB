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
import type { Order } from "@/lib/types";
import { MOCK_ORDERS } from "@/lib/content";

type User = {
  name: string;
  email: string;
};

type UserContextValue = {
  user: User | null;
  login: (email: string, name: string) => void;
  logout: () => void;
  loyaltyPoints: number;
  addLoyaltyPoints: (pts: number) => void;
  orders: Order[];
  addOrder: (order: Order) => void;
};

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loyaltyPoints, setLoyaltyPoints] = useState(240);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("jbb-user");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate session after mount
      if (raw) setUser(JSON.parse(raw));
      const pts = localStorage.getItem("jbb-loyalty");
      if (pts) setLoyaltyPoints(Number(pts));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem("jbb-user", JSON.stringify(user));
    else localStorage.removeItem("jbb-user");
  }, [user]);

  useEffect(() => {
    localStorage.setItem("jbb-loyalty", String(loyaltyPoints));
  }, [loyaltyPoints]);

  const login = useCallback((email: string, name: string) => {
    setUser({ email, name });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const addLoyaltyPoints = useCallback((pts: number) => {
    setLoyaltyPoints((p) => p + pts);
  }, []);

  const addOrder = useCallback((order: Order) => {
    setOrders((o) => [order, ...o]);
  }, []);

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
      loyaltyPoints,
      addLoyaltyPoints,
      orders,
      addOrder,
    }),
    [user, login, logout, loyaltyPoints, addLoyaltyPoints, orders, addOrder],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
}
