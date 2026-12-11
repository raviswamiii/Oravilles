"use client";

import { useSignInGate } from "@/app/lib/auth";
import { saveWishlist } from "@/app/lib/wishlist";
import { useRoomRating } from "@/app/lib/roomReviews";
import { useWishlist } from "@/app/hooks/useWishlist";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import RoomCard, { type RoomCardData } from "@/app/components/rooms/RoomCard";

const { relatedRooms: copy } = detailedRoomPageContent;

// Related cards keep a taller photo on phones than the shared default
const RELATED_IMAGE_HEIGHT = "h-[300px] sm:h-[300px] lg:h-[330px] xl:h-[250px]";

/**
 * Grid of suggested rooms with live ratings and wishlist hearts. Owns no
 * state: the wishlist and ratings are read from browser storage.
 */
export default function RelatedRoomGrid({ rooms }: { rooms: RoomCardData[] }) {
  const wishlist = useWishlist();
  const getRoomRating = useRoomRating();
  const requireSignIn = useSignInGate();

  const toggleFavorite = (roomId: number) => {
    if (!requireSignIn(copy.wishlistSignInPrompt)) return;

    saveWishlist(
      wishlist.includes(roomId)
        ? wishlist.filter((id) => id !== roomId)
        : [...wishlist, roomId],
    );
  };

  return (
    <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-16 xl:grid-cols-4">
      {rooms.map((room) => (
        <RoomCard
          key={room.id}
          room={room}
          rating={getRoomRating(room.id)}
          isFavorite={wishlist.includes(room.id)}
          onToggleFavorite={toggleFavorite}
          linkLabel={copy.cardLinkLabel(room.name)}
          imageHeightClassName={RELATED_IMAGE_HEIGHT}
        />
      ))}
    </div>
  );
}
