"use client";

import { useMemo } from "react";
import { rooms } from "@/app/data/roomsPageData";
import { useWishlist } from "@/app/hooks/useWishlist";

export type SavedRoom = (typeof rooms)[number];

/**
 * The rooms on the visitor's wishlist, most recently saved first. Ids of
 * rooms that no longer exist are skipped. Live: follows every save/remove.
 */
export function useSavedRooms(): SavedRoom[] {
  const wishlist = useWishlist();

  return useMemo(
    () =>
      [...wishlist]
        .reverse()
        .map((id) => rooms.find((room) => room.id === id))
        .filter((room) => room !== undefined),
    [wishlist],
  );
}
