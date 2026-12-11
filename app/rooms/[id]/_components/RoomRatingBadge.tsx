"use client";

import { Star } from "lucide-react";
import { calculateRating } from "@/app/data/roomReviewsData";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import { useRoomReviews } from "@/app/lib/roomReviews";

const { intro } = detailedRoomPageContent;

/**
 * The live guest rating in the room intro ("4.8 Guest rating"), counting
 * reviews the visitor wrote in this browser. Owns no state.
 */
export default function RoomRatingBadge({ roomId }: { roomId: number }) {
  const reviews = useRoomReviews(roomId);

  return (
    <span className="inline-flex items-center gap-1.5 sm:gap-2">
      <Star
        size={13}
        fill="currentColor"
        className="shrink-0 text-[var(--primary)]"
      />
      {reviews.length > 0 ? (
        <span>
          {calculateRating(reviews).toFixed(1)}{" "}
          <span className="hidden sm:inline">
            {intro.ratingPrefixDesktopOnly}
          </span>
          {intro.ratingLabel}
        </span>
      ) : (
        intro.noRatings
      )}
    </span>
  );
}
