"use client";

import { useEffect } from "react";
import {
  roomGridContent,
  roomsCollectionContent,
} from "@/app/data/roomsPageData";
import { useSignInGate } from "@/app/lib/auth";
import { saveWishlist } from "@/app/lib/wishlist";
import { useWishlist } from "@/app/hooks/useWishlist";
import { useRoomRating } from "@/app/lib/roomReviews";
import SectionHeading from "@/app/components/ui/SectionHeading";
import RoomCard from "@/app/components/rooms/RoomCard";
import { getRoomLinkQuery, type RoomSearch } from "@/app/rooms/_lib/roomSearch";
import type { RoomFilterValues } from "@/app/rooms/_lib/roomFilters";
import { useRoomFilters } from "@/app/rooms/_components/useRoomFilters";
import RoomSearchSummary from "@/app/rooms/_components/RoomSearchSummary";
import RoomCollectionToolbar from "@/app/rooms/_components/RoomCollectionToolbar";
import NoRoomsFound from "@/app/rooms/_components/NoRoomsFound";

// Matches the grid below: 1 column, 2 from sm, 3 from lg (page gutters aside)
const CARD_IMAGE_SIZES =
  "(min-width: 1280px) 27vw, (min-width: 1024px) 28vw, (min-width: 640px) 46vw, 94vw";
// The rooms grid keeps the tall photo at xl (RoomCard's default is shorter)
const CARD_IMAGE_HEIGHT = "h-[250px] sm:h-[300px] lg:h-[330px]";

/**
 * "Find Your Perfect Stay": heading, filter toolbar and the room grid
 * (or a no-results message).
 *
 * State: all filters, via useRoomFilters. Wishlist hearts follow the
 * stored wishlist (useWishlist); saving one needs an account.
 */
export default function RoomCollection({
  search,
  initialFilters,
}: {
  search: RoomSearch;
  /**
   * Filters saved in the URL (defaults when there are none). Left out by
   * the prerender fallback, which starts from the defaults and never
   * writes to the URL.
   */
  initialFilters?: RoomFilterValues;
}) {
  const getRoomRating = useRoomRating();
  const filters = useRoomFilters(search, initialFilters, getRoomRating);
  const favorites = useWishlist();
  const requireSignIn = useSignInGate();
  const roomLinkQuery = getRoomLinkQuery(search);

  // A fresh load of /rooms#room-collection can run before this section is
  // in place (it waits for the URL search), so jump to the anchor once here
  useEffect(() => {
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    if (!targetId) return;

    const frame = requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggleFavorite = (id: number) => {
    if (!requireSignIn(roomGridContent.signInToSave)) return;

    saveWishlist(
      favorites.includes(id)
        ? favorites.filter((item) => item !== id)
        : [...favorites, id],
    );
  };

  return (
    <section id="room-collection" className="w-full pt-12 lg:py-15 lg:mt-10">
      <div>
        <SectionHeading>{roomsCollectionContent.heading}</SectionHeading>
      </div>

      <RoomSearchSummary search={search} />

      <RoomCollectionToolbar filters={filters} />

      <div className="my-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
        {filters.filteredRooms.map((room) => (
          <RoomCard
            key={room.id}
            room={room}
            rating={getRoomRating(room.id)}
            isFavorite={favorites.includes(room.id)}
            onToggleFavorite={toggleFavorite}
            imageSizes={CARD_IMAGE_SIZES}
            imageHeightClassName={CARD_IMAGE_HEIGHT}
            href={`/rooms/${room.id}${roomLinkQuery}`}
            linkLabel={roomGridContent.cardLinkLabel(room.name)}
          />
        ))}
      </div>

      {filters.filteredRooms.length === 0 && (
        <NoRoomsFound
          isSearchActive={filters.isSearchActive}
          onReset={filters.reset}
        />
      )}
    </section>
  );
}
