"use client";

/**
 * Live booking facts for the chosen stay, read from browser storage with
 * useSyncExternalStore. The server and hydration renders get the "not
 * known yet" value (null / "none"), so their HTML always matches.
 */

import { useSyncExternalStore } from "react";
import { CART_UPDATED_EVENT } from "@/app/lib/cart";
import { getRoomsLeft } from "@/app/lib/roomAvailability";
import {
  getCartMatch,
  type CartMatch,
} from "@/app/rooms/[id]/_lib/roomCart";
import type { Stay } from "@/app/rooms/[id]/_lib/stayRules";

// Booking requests are only written on other pages, so another tab is the
// only way they change while this page is open
const subscribeToBookings = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
};

// Fired by saveCart() and on sign-in/sign-out (the cart is per account)
const subscribeToCart = (onChange: () => void) => {
  window.addEventListener(CART_UPDATED_EVENT, onChange);
  window.addEventListener("storage", onChange);

  return () => {
    window.removeEventListener(CART_UPDATED_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

const getUnknownRoomsLeft = () => null;
const getNoCartMatch = (): CartMatch => "none";

/** Rooms of this type still free on every night of the stay (null until known). */
export function useRoomsLeft(
  roomId: number,
  checkIn: string,
  checkOut: string,
): number | null {
  return useSyncExternalStore(
    subscribeToBookings,
    () => getRoomsLeft(roomId, checkIn, checkOut),
    getUnknownRoomsLeft,
  );
}

/** How the stay compares with what the cart already holds for this room. */
export function useCartMatch(roomId: number, stay: Stay): CartMatch {
  return useSyncExternalStore(
    subscribeToCart,
    () => getCartMatch(roomId, stay),
    getNoCartMatch,
  );
}
