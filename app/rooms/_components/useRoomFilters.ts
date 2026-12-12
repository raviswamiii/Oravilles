"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { BOOKING_REQUESTS_KEY } from "@/app/lib/roomAvailability";
import { hasAnySearch, type RoomSearch } from "@/app/rooms/_lib/roomSearch";
import {
  countActiveFilters,
  filterRooms,
  getDefaultFilters,
  getPriceRangeError,
  writeRoomFilters,
  MAX_GUESTS,
  MAX_ROOM_PRICE,
  MIN_ROOM_PRICE,
  PRICE_STEP,
  type PriceInput,
  type RoomFilterValues,
} from "@/app/rooms/_lib/roomFilters";

// Booking requests are written on other pages, so another tab is the only
// way they change while this page is open
const subscribeToBookings = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
};

// Raw string, so snapshots compare by value; null on the server
const readBookings = () => localStorage.getItem(BOOKING_REQUESTS_KEY) ?? "[]";
const readNoBookings = () => null;

/** -1 steps down, +1 steps up. */
export type StepDirection = -1 | 1;

/**
 * All filter state of the room collection, plus what follows from it:
 * the matching rooms, the price error and the active-filter count.
 *
 * The home-page search (`search`) always applies: its dates and party
 * narrow the list, and its destination is where the location menu starts.
 * The filters start from `initialFilters` (read from the URL) and are
 * written back to the URL as they change, so a refresh keeps them. The
 * caller remounts this (keyed on the search) when the search changes.
 */
export function useRoomFilters(
  search: RoomSearch,
  initialFilters: RoomFilterValues | undefined,
  getRating: (roomId: number) => number,
) {
  // No saved filters given: the prerender fallback, which leaves the URL alone
  const syncsUrl = initialFilters !== undefined;
  const start = initialFilters ?? getDefaultFilters(search.destination);

  const [category, setCategory] = useState(start.category);
  const [location, setLocation] = useState(start.location);
  const [minPrice, setMinPrice] = useState<PriceInput>(start.minPrice);
  const [maxPrice, setMaxPrice] = useState<PriceInput>(start.maxPrice);
  const [minRating, setMinRating] = useState(start.minRating);
  const [minGuests, setMinGuests] = useState(start.minGuests);

  // Which rooms are fully booked comes from browser storage: unknown (null)
  // on the server and in the hydration render, so their HTML matches
  const bookings = useSyncExternalStore(
    subscribeToBookings,
    readBookings,
    readNoBookings,
  );

  const values = { category, location, minPrice, maxPrice, minRating, minGuests };
  const priceRangeError = getPriceRangeError(minPrice, maxPrice);
  const { destination } = search;

  // Keep the filters in the URL (replacing the entry, so Back still leaves
  // the page). Next.js keeps useSearchParams in step with replaceState.
  useEffect(() => {
    if (!syncsUrl) return;

    const params = new URLSearchParams(window.location.search);
    writeRoomFilters(
      params,
      { category, location, minPrice, maxPrice, minRating, minGuests },
      destination,
    );

    const query = params.toString();
    const { pathname, search: currentQuery, hash } = window.location;
    if (`?${query}` === currentQuery || (!query && !currentQuery)) return;

    window.history.replaceState(
      null,
      "",
      `${pathname}${query ? `?${query}` : ""}${hash}`,
    );
  }, [
    syncsUrl,
    category,
    location,
    minPrice,
    maxPrice,
    minRating,
    minGuests,
    destination,
  ]);

  const filteredRooms = filterRooms({
    values,
    priceRangeError,
    search,
    getRating,
    bookingsLoaded: bookings !== null,
  });

  // Price steppers keep min <= max and stay inside the hotel's price range
  const stepMinPrice = (direction: StepDirection) =>
    setMinPrice((prev) => {
      const current = prev === "" ? MIN_ROOM_PRICE : prev;
      return direction < 0
        ? Math.max(current - PRICE_STEP, MIN_ROOM_PRICE)
        : Math.min(current + PRICE_STEP, maxPrice === "" ? Infinity : maxPrice);
    });

  const stepMaxPrice = (direction: StepDirection) =>
    setMaxPrice((prev) => {
      const current = prev === "" ? MAX_ROOM_PRICE : prev;
      return direction < 0
        ? Math.max(current - PRICE_STEP, minPrice === "" ? 0 : minPrice)
        : Math.min(current + PRICE_STEP, MAX_ROOM_PRICE);
    });

  const stepGuests = (direction: StepDirection) =>
    setMinGuests((prev) => Math.min(MAX_GUESTS, Math.max(1, prev + direction)));

  return {
    ...values,
    priceRangeError,
    filteredRooms,
    activeFilterCount: countActiveFilters(values),
    isSearchActive: hasAnySearch(search),

    // Which stepper buttons are disabled
    limits: {
      minPriceAtFloor: minPrice !== "" && minPrice <= MIN_ROOM_PRICE,
      minPriceAtMax: minPrice !== "" && maxPrice !== "" && minPrice >= maxPrice,
      maxPriceAtMin: maxPrice !== "" && minPrice !== "" && maxPrice <= minPrice,
      maxPriceAtCeiling: maxPrice !== "" && maxPrice >= MAX_ROOM_PRICE,
      guestsAtFloor: minGuests <= 1,
      guestsAtCeiling: minGuests >= MAX_GUESTS,
    },

    setMinPrice,
    setMaxPrice,
    setMinRating,
    stepMinPrice,
    stepMaxPrice,
    stepGuests,

    selectCategory: setCategory,
    selectLocation: setLocation,
    /** Back to the starting filters; the search itself still applies. */
    reset: () => {
      const defaults = getDefaultFilters(destination);
      setCategory(defaults.category);
      setLocation(defaults.location);
      setMinPrice(defaults.minPrice);
      setMaxPrice(defaults.maxPrice);
      setMinRating(defaults.minRating);
      setMinGuests(defaults.minGuests);
    },
  };
}

export type RoomFiltersState = ReturnType<typeof useRoomFilters>;
