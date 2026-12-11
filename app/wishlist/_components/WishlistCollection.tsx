"use client";

import type { ReactNode } from "react";
import { Trash2 } from "lucide-react";
import { wishlistPageContent } from "@/app/data/wishlistData";
import { saveWishlist } from "@/app/lib/wishlist";
import { useWishlist } from "@/app/hooks/useWishlist";
import { useRoomRating } from "@/app/lib/roomReviews";
import SectionHeading from "@/app/components/ui/SectionHeading";
import SavedRoomCard from "@/app/wishlist/_components/SavedRoomCard";
import { useSavedRooms } from "@/app/wishlist/_components/useSavedRooms";

type WishlistCollectionProps = {
  /** Shown when nothing is saved (Server Component from page.tsx). */
  emptyState: ReactNode;
  /** Shown under the cards when something is saved (Server Component). */
  bottomCta: ReactNode;
};

/**
 * The saved rooms grid with "Clear wishlist", or the empty state. No local
 * state: the wishlist lives in localStorage and `useWishlist` follows it.
 */
export default function WishlistCollection({
  emptyState,
  bottomCta,
}: WishlistCollectionProps) {
  const wishlist = useWishlist();
  const savedRooms = useSavedRooms();
  // Live room rating (built-in + visitor reviews), same as the room page
  const getRoomRating = useRoomRating();

  const removeFromWishlist = (id: number) =>
    saveWishlist(wishlist.filter((item) => item !== id));

  const hasSavedRooms = savedRooms.length > 0;

  return (
    <section className="mx-auto w-full max-w-[1500px] py-10 lg:py-15">
      {/* COLLECTION HEADING */}
      <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-center">
        <div>
          <SectionHeading>{wishlistPageContent.collection.heading}</SectionHeading>
        </div>

        {hasSavedRooms && (
          <button
            type="button"
            onClick={() => saveWishlist([])}
            className="flex w-fit items-center gap-2 text-[10px] font-medium uppercase tracking-[0.15em] text-[var(--foreground)]/50 cursor-pointer"
          >
            <Trash2 size={14} />
            {wishlistPageContent.collection.clear}
          </button>
        )}
      </div>

      {hasSavedRooms ? (
        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {savedRooms.map((room) => (
            <SavedRoomCard
              key={room.id}
              room={room}
              rating={getRoomRating(room.id)}
              onRemove={removeFromWishlist}
            />
          ))}
        </div>
      ) : (
        emptyState
      )}

      {hasSavedRooms && bottomCta}
    </section>
  );
}
