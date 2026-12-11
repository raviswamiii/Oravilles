"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import {
  isBuiltInReview,
  type RoomReview,
} from "@/app/data/roomReviewsData";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import ReviewCard from "@/app/rooms/[id]/_components/ReviewCard";

const { list: copy } = detailedRoomPageContent.reviews;

// Reviews shown before "Show all"
const PREVIEW_COUNT = 4;

type ReviewListProps = {
  reviews: RoomReview[];
  /** Signed-in visitor's email (null when signed out). */
  viewerEmail: string | null;
  showAll: boolean;
  onToggleShowAll: () => void;
  onDelete: (reviewId: RoomReview["id"]) => void;
};

/**
 * "What guests are saying": the review cards (first four unless expanded)
 * or an empty state, and the Show all / Show fewer toggle. Owns which
 * review is waiting for its deletion to be confirmed (one at a time).
 */
export default function ReviewList({
  reviews,
  viewerEmail,
  showAll,
  onToggleShowAll,
  onDelete,
}: ReviewListProps) {
  const [pendingDelete, setPendingDelete] = useState<RoomReview["id"] | null>(
    null,
  );

  // Only visitor reviews by the signed-in account; built-in ones never
  const canDelete = (review: RoomReview) =>
    !isBuiltInReview(review) &&
    viewerEmail !== null &&
    review.authorEmail === viewerEmail;

  const shownReviews = showAll ? reviews : reviews.slice(0, PREVIEW_COUNT);

  return (
    <>
      {/* REVIEWS LIST HEADER */}
      <div className="mb-8 flex items-center justify-between">
        <h3 className={`${cormorant.className} text-3xl`}>{copy.heading}</h3>

        <span className="text-[10px] text-[var(--muted)]">
          {copy.count(reviews.length)}
        </span>
      </div>

      {/* INDIVIDUAL REVIEWS */}
      {reviews.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {shownReviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              canDelete={canDelete(review)}
              isConfirmingDelete={pendingDelete === review.id}
              onRequestDelete={() => setPendingDelete(review.id)}
              onConfirmDelete={() => {
                onDelete(review.id);
                setPendingDelete(null);
              }}
              onCancelDelete={() => setPendingDelete(null)}
            />
          ))}
        </div>
      ) : (
        <div className="border-t border-[var(--border)] py-12 text-center">
          <p className={`${cormorant.className} text-3xl`}>
            {copy.emptyHeading}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            {copy.emptyDescription}
          </p>
        </div>
      )}

      {/* VIEW ALL */}
      {reviews.length > PREVIEW_COUNT && (
        <div className="mt-8 border-t border-[var(--border)] pt-8">
          <button
            type="button"
            onClick={onToggleShowAll}
            className="inline-flex h-12 items-center gap-3 border border-[var(--foreground)] px-6 text-[10px] font-semibold uppercase tracking-[0.14em] transition-all hover:bg-[var(--foreground)] hover:text-[var(--background)]"
          >
            {showAll ? copy.showFewer : copy.showAll(reviews.length)}
            <ArrowUpRight size={15} />
          </button>
        </div>
      )}
    </>
  );
}
