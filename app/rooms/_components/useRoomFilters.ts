"use client";

import { useState, useSyncExternalStore } from "react";
import { roomFilterContent } from "@/app/data/roomsPageData";
import { BOOKING_REQUESTS_KEY } from "@/app/lib/roomAvailability";
import { hasAnySearch, type RoomSearch } from "@/app/rooms/_lib/roomSearch";
import {
  countActiveFilters,
  filterRooms,
  getPriceRangeError,
  MAX_GUESTS,
  MAX_ROOM_PRICE,
  MIN_ROOM_PRICE,
  PRICE_STEP,
  type PriceInput,
} from "@/app/rooms/_lib/roomFilters";

const { allCategories, allLocations } = roomFilterContent;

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

const startingLocation = (search: RoomSearch) =>
  search.destination || allLocations;

/**
 * All filter state of the room collection, plus what follows from it:
 * the matching rooms, the price error and the active-filter count.
 *
 * The home-page search (`search`) narrows the list until the guest touches
 * a tab, the location menu or "Apply"/"Reset"; from then on only the
 * rooms page's own filters apply (`hasApplied`).
 */
export function useRoomFilters(
  search: RoomSearch,
  getRating: (roomId: number) => number,
) {
  const [category, setCategory] = useState(allCategories);
  const [location, setLocation] = useState(() => startingLocation(search));
  const [minPrice, setMinPrice] = useState<PriceInput>(MIN_ROOM_PRICE);
  const [maxPrice, setMaxPrice] = useState<PriceInput>(MAX_ROOM_PRICE);
  const [minRating, setMinRating] = useState(0);
  const [minGuests, setMinGuests] = useState(1);
  const [hasApplied, setHasApplied] = useState(false);

  // A new searched destination (e.g. a second search) resets the location
  // menu to it. Adjusted while rendering, as React recommends, not in an effect.
  const [destination, setDestination] = useState(search.destination);
  if (destination !== search.destination) {
    setDestination(search.destination);
    setLocation(startingLocation(search));
  }

  // Which rooms are fully booked comes from browser storage: unknown (null)
  // on the server and in the hydration render, so their HTML matches
  const bookings = useSyncExternalStore(
    subscribeToBookings,
    readBookings,
    readNoBookings,
  );

  const values = { category, location, minPrice, maxPrice, minRating, minGuests };
  const priceRangeError = getPriceRangeError(minPrice, maxPrice);

  const filteredRooms = filterRooms({
    values,
    priceRangeError,
    search,
    ignoreSearch: hasApplied,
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
    isSearchActive: !hasApplied && hasAnySearch(search),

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

    selectCategory: (next: string) => {
      setHasApplied(true);
      setCategory(next);
    },
    selectLocation: (next: string) => {
      setHasApplied(true);
      setLocation(next);
    },
    /** "Apply": the panel's values now replace the home-page search. */
    markApplied: () => setHasApplied(true),
    reset: () => {
      setHasApplied(true);
      setCategory(allCategories);
      setLocation(allLocations);
      setMinPrice(MIN_ROOM_PRICE);
      setMaxPrice(MAX_ROOM_PRICE);
      setMinRating(0);
      setMinGuests(1);
    },
  };
}

export type RoomFiltersState = ReturnType<typeof useRoomFilters>;
