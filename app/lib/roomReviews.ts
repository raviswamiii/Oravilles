"use client";

/**
 * Reviews written by visitors in this browser.
 *
 * There is no backend, so each room's visitor reviews live in localStorage
 * under `room-reviews-<roomId>` as a JSON `RoomReview[]` (newest first).
 * Built-in reviews come from roomReviewsData and are never stored here.
 * Every write fires ROOM_REVIEWS_UPDATED_EVENT so open components update;
 * the browser's "storage" event covers other tabs.
 *
 * The hooks read storage through useSyncExternalStore: the server and the
 * hydration render see no visitor reviews (so their HTML matches), then
 * the browser's saved reviews appear without an extra effect.
 */

import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  calculateRating,
  getBuiltInRating,
  getBuiltInReviews,
  type RoomReview,
} from "@/app/data/roomReviewsData";

export const ROOM_REVIEWS_UPDATED_EVENT = "roomReviewsUpdated";

const STORAGE_PREFIX = "room-reviews-";

const getStorageKey = (roomId: number | string) =>
  `${STORAGE_PREFIX}${roomId}`;

// Raw stored JSON (or null). Strings compare by value, which is what
// useSyncExternalStore needs from a snapshot.
const readStoredReviews = (roomId: number | string): string | null => {
  try {
    return localStorage.getItem(getStorageKey(roomId));
  } catch {
    return null;
  }
};

const parseReviews = (saved: string | null): RoomReview[] => {
  if (!saved) return [];

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

// Reviews written by the visitor in this browser (newest first)
export const getUserReviews = (roomId: number | string): RoomReview[] => {
  if (typeof window === "undefined") return [];

  return parseReviews(readStoredReviews(roomId));
};

export const saveUserReviews = (
  roomId: number | string,
  reviews: RoomReview[],
) => {
  localStorage.setItem(getStorageKey(roomId), JSON.stringify(reviews));
  window.dispatchEvent(new Event(ROOM_REVIEWS_UPDATED_EVENT));
};

// Visitor reviews first, then the built-in reviews
export const getAllReviews = (roomId: number | string): RoomReview[] => [
  ...getUserReviews(roomId),
  ...getBuiltInReviews(roomId),
];

const subscribeToReviews = (onChange: () => void) => {
  window.addEventListener(ROOM_REVIEWS_UPDATED_EVENT, onChange);
  window.addEventListener("storage", onChange);

  return () => {
    window.removeEventListener(ROOM_REVIEWS_UPDATED_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

const getServerReviewsSnapshot = () => null;

/** One room's visitor reviews, kept in sync with storage. */
export function useUserReviews(roomId: number | string): RoomReview[] {
  const saved = useSyncExternalStore(
    subscribeToReviews,
    () => readStoredReviews(roomId),
    getServerReviewsSnapshot,
  );

  return useMemo(() => parseReviews(saved), [saved]);
}

/** One room's visitor reviews followed by its built-in reviews. */
export function useRoomReviews(roomId: number | string): RoomReview[] {
  const userReviews = useUserReviews(roomId);

  return useMemo(
    () => [...userReviews, ...getBuiltInReviews(roomId)],
    [userReviews, roomId],
  );
}

// Every room's stored reviews in one string, so any change anywhere gives
// a new snapshot ("" when the visitor has written none)
const readAllStoredReviews = () => {
  try {
    const entries: string[] = [];

    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (key?.startsWith(STORAGE_PREFIX)) {
        entries.push(`${key}=${localStorage.getItem(key)}`);
      }
    }

    return entries.sort().join("\n");
  } catch {
    return "";
  }
};

const getServerAllReviewsSnapshot = () => "";

/**
 * Returns a function that gives a room's live rating (built-in + visitor
 * reviews). Server and hydration renders use the built-in rating so their
 * HTML matches; the visitor's reviews are counted from then on.
 */
export const useRoomRating = () => {
  const storedReviews = useSyncExternalStore(
    subscribeToReviews,
    readAllStoredReviews,
    getServerAllReviewsSnapshot,
  );

  return useCallback(
    (roomId: number | string) =>
      storedReviews
        ? calculateRating(getAllReviews(roomId))
        : getBuiltInRating(roomId),
    [storedReviews],
  );
};
