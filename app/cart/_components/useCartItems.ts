"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  readCartSnapshot,
  subscribeToCart,
  type CartItem,
} from "@/app/lib/cart";
import { parseCartItems } from "@/app/cart/_lib/cartStays";

// The server can't read localStorage: null means "not loaded yet"
const getServerSnapshot = () => null;

/**
 * The signed-in visitor's cart, kept in sync with every `saveCart()`.
 * Returns null during server rendering, then the parsed items.
 */
export function useCartItems(): CartItem[] | null {
  const snapshot = useSyncExternalStore<string | null>(
    subscribeToCart,
    readCartSnapshot,
    getServerSnapshot,
  );

  return useMemo(
    () => (snapshot === null ? null : parseCartItems(snapshot)),
    [snapshot],
  );
}
