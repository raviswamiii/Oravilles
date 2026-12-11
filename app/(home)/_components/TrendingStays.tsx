"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { rooms, roomLocations } from "@/app/data/roomsPageData";
import { hotelCollectionData } from "@/app/data/homePageData";
import { useSignInGate } from "@/app/lib/auth";
import { useRoomRating } from "@/app/lib/roomReviews";
import { saveWishlist } from "@/app/lib/wishlist";
import { useWishlist } from "@/app/hooks/useWishlist";
import RoomCard from "@/app/components/rooms/RoomCard";

const text = hotelCollectionData;
const ALL_LOCATIONS = text.allLocationsTab;
const LOCATION_TABS = [
  ALL_LOCATIONS,
  ...roomLocations.filter((location) => location !== ALL_LOCATIONS),
];
const MAX_ROOMS = 4;

const ARROW_HOVER =
  "transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1";

/**
 * "Top trending stays worldwide": location tabs and up to four room cards
 * with wishlist hearts and live ratings.
 *
 * Client Component: owns the active location tab and reads the wishlist
 * and visitor reviews from browser storage.
 */
export default function TrendingStays() {
  const [activeLocation, setActiveLocation] = useState(ALL_LOCATIONS);
  const favorites = useWishlist();
  const getRoomRating = useRoomRating();
  // Saving to the wishlist needs an account
  const requireSignIn = useSignInGate();

  const visibleRooms = rooms.filter(
    (room) =>
      activeLocation === ALL_LOCATIONS || room.location === activeLocation,
  );

  const toggleFavorite = (roomId: number) => {
    if (!requireSignIn(text.wishlistSignInMessage)) return;

    saveWishlist(
      favorites.includes(roomId)
        ? favorites.filter((id) => id !== roomId)
        : [...favorites, roomId],
    );
  };

  return (
    <div className="my-12 lg:mt-16 sm:mt-20">
      <h3
        className={`${cormorant.className} mb-7 text-3xl font-medium text-[var(--foreground)] sm:text-4xl lg:mt-12 lg:text-5xl`}
      >
        {text.trendingHeading}
      </h3>

      {/* Location tabs. On phones "View all" moves below the cards so the
          tabs get the full row. */}
      <div className="mb-6 flex items-end border-b border-[var(--border)]/70">
        <div className="flex min-w-0 flex-1 items-center gap-6 overflow-x-auto hide-scrollbar sm:gap-7">
          {LOCATION_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              aria-pressed={activeLocation === tab}
              onClick={() => setActiveLocation(tab)}
              className={`relative shrink-0 pb-3 text-xs font-medium transition-colors duration-300 ${
                activeLocation === tab
                  ? "text-[var(--primary)]"
                  : "text-[var(--foreground)]/50 hover:text-[var(--foreground)]"
              }`}
            >
              {tab}

              {activeLocation === tab && (
                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[var(--primary)]" />
              )}
            </button>
          ))}
        </div>

        <Link
          href={text.ctaHref}
          className="group hidden shrink-0 items-center gap-2 whitespace-nowrap pb-3 pl-5 text-xs font-medium tracking-wide text-[var(--foreground)] transition-colors hover:text-[var(--primary)] sm:flex"
        >
          {text.viewAllLabel}
          <ArrowUpRight size={15} className={ARROW_HOVER} />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16 xl:grid-cols-4 xl:gap-x-7 ">
        {visibleRooms.slice(0, MAX_ROOMS).map((room) => (
          <RoomCard
            key={room.id}
            room={room}
            rating={getRoomRating(room.id)}
            isFavorite={favorites.includes(room.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>

      {visibleRooms.length === 0 && (
        <div className="py-12 text-center">
          <p className={`${cormorant.className} text-2xl text-[var(--foreground)]`}>
            {text.emptyTitle}
          </p>
          <p className="mt-2 text-xs text-[var(--foreground)]/50">
            {text.emptyDescription}
          </p>
        </div>
      )}

      {/* View all - phones only; larger screens show it beside the tabs */}
      <Link
        href={text.ctaHref}
        className="group mt-10 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[var(--foreground)] text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--foreground)] transition-colors hover:bg-[var(--foreground)] hover:text-[var(--background)] sm:hidden"
      >
        {text.viewAllLabel}
        <ArrowUpRight size={14} className={ARROW_HOVER} />
      </Link>
    </div>
  );
}
