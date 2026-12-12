"use client";

/**
 * Live booking facts for the chosen stay, read from browser storage with
 * useSyncExternalStore. The server and hydration renders get the "not
 * known yet" value (null / "none"), so their HTML always matches.
 */

import { useMemo, useSyncExternalStore } from "react";
import { CART_UPDATED_EVENT } from "@/app/lib/cart";
import {
  getFullyBookedRanges,
  getRoomsLeft,
} from "@/app/lib/roomAvailability";
import { formatStayDate } from "@/app/lib/stayDates";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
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

const { availability } = detailedRoomPageContent.booking;

const getUnknownRoomsLeft = () => null;
const getNoBookedRanges = () => "[]";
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

/**
 * The fully booked periods that clash with the stay, as display text
 * ("09 Jan 2027 until 16 Jan 2027"). Empty until storage is read.
 */
export function useBookedPeriods(
  roomId: number,
  checkIn: string,
  checkOut: string,
): string[] {
  // A JSON string, so the snapshot stays equal while nothing changes
  const json = useSyncExternalStore(
    subscribeToBookings,
    () => JSON.stringify(getFullyBookedRanges(roomId, checkIn, checkOut)),
    getNoBookedRanges,
  );

  return useMemo(
    () =>
      (JSON.parse(json) as { from: string; to: string }[]).map((range) =>
        availability.bookedPeriod(
          formatStayDate(range.from),
          formatStayDate(range.to),
        ),
      ),
    [json],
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
