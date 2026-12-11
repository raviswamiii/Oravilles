"use client";

import { useCallback, useEffect, useState } from "react";
import {
  calculateRating,
  getBuiltInRating,
  getBuiltInReviews,
  type RoomReview,
} from "../data/roomReviews";

export const ROOM_REVIEWS_UPDATED_EVENT = "roomReviewsUpdated";

const getStorageKey = (roomId: number | string) => `room-reviews-${roomId}`;

// Reviews written by the visitor in this browser (newest first)
export const getUserReviews = (roomId: number | string): RoomReview[] => {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(getStorageKey(roomId));
    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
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

/**
 * Returns a function that gives a room's live rating (built-in + visitor
 * reviews). Starts with the built-in rating so server and client render
 * the same value, then updates after mount and whenever reviews change.
 */
export const useRoomRating = () => {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const refresh = () => setVersion((value) => value + 1);

    refresh();
    window.addEventListener(ROOM_REVIEWS_UPDATED_EVENT, refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener(ROOM_REVIEWS_UPDATED_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  return useCallback(
    (roomId: number | string) =>
      version === 0
        ? getBuiltInRating(roomId)
        : calculateRating(getAllReviews(roomId)),
    [version],
  );
};
