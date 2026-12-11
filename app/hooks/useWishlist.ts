"use client";

import { useMemo, useSyncExternalStore } from "react";
import { getWishlist } from "@/app/lib/wishlist";

// Fired by saveWishlist() and by sign-in/sign-out (the list is per account)
const WISHLIST_EVENT = "wishlistUpdated";

const subscribe = (onChange: () => void) => {
  window.addEventListener(WISHLIST_EVENT, onChange);
  return () => window.removeEventListener(WISHLIST_EVENT, onChange);
};

// useSyncExternalStore compares snapshots with Object.is, so hand it a
// string (equal by value) rather than a fresh array on every read
const getSnapshot = () => JSON.stringify(getWishlist());
const getServerSnapshot = () => "[]";

/**
 * The signed-in visitor's saved room ids. Re-renders whenever the wishlist
 * or the signed-in account changes; empty on the server and when signed out.
 * Write with `saveWishlist()` from `@/app/lib/wishlist`.
 */
export function useWishlist(): number[] {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return useMemo(() => JSON.parse(snapshot) as number[], [snapshot]);
}
