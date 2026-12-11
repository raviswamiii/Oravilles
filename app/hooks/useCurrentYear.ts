"use client";

import { useSyncExternalStore } from "react";

// Used on the server and during hydration, so the prerendered HTML is
// stable; the browser then swaps in the real year without a mismatch.
const FALLBACK_YEAR = "2026";

const subscribeToNothing = () => () => {};
const getYear = () => String(new Date().getFullYear());
const getFallbackYear = () => FALLBACK_YEAR;

/**
 * The visitor's current year as a string, e.g. for a copyright line.
 * Reading the clock happens in the browser only, which keeps prerendered
 * pages free of `new Date()` calls.
 */
export function useCurrentYear() {
  return useSyncExternalStore(subscribeToNothing, getYear, getFallbackYear);
}
