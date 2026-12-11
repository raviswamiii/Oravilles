import { Star } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import {
  calculateRating,
  type RoomReview,
} from "@/app/data/roomReviewsData";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";

const { overview: copy } = detailedRoomPageContent.reviews;

const STARS = [1, 2, 3, 4, 5];

/**
 * Overall rating (number, partly filled stars, review count) beside a
 * 5-to-1 star breakdown. Stateless.
 */
export default function RatingOverview({ reviews }: { reviews: RoomReview[] }) {
  const average = calculateRating(reviews);
  const averageLabel = average.toFixed(1);

  const distribution = [...STARS].reverse().map((rating) => {
    const count = reviews.filter((review) => review.rating === rating).length;
    return {
      rating,
      count,
      percentage: reviews.length ? (count / reviews.length) * 100 : 0,
    };
  });

  return (
    <div className="mb-14 grid grid-cols-1 gap-10 border-y border-[var(--border)] py-9 md:grid-cols-[220px_1fr] md:gap-16">
      {/* OVERALL RATING */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-3">
          <Star size={23} fill="currentColor" className="text-[var(--primary)]" />

          <span className={`${cormorant.className} text-6xl leading-none`}>
            {averageLabel}
          </span>
        </div>

        <div
          className="mt-4 flex gap-1"
          role="img"
          aria-label={copy.ratedLabel(averageLabel)}
        >
          {STARS.map((star) => {
            // How much of this star to fill: 0 to 100%
            const fillPercent =
              Math.min(Math.max(average - (star - 1), 0), 1) * 100;

            return (
              <span key={star} className="relative inline-flex h-[13px] w-[13px]">
                {/* Only the filled part shows, clipped to the exact rating */}
                <span
                  className="absolute inset-y-0 left-0 overflow-hidden"
                  style={{ width: `${fillPercent}%` }}
                >
                  <Star
                    size={13}
                    fill="currentColor"
                    className="max-w-none text-[var(--primary)]"
                  />
                </span>
              </span>
            );
          })}
        </div>

        <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.14em]">
          {copy.count(reviews.length)}
        </p>

        <p className="mt-1 text-[10px] text-[var(--muted)]">{copy.label}</p>
      </div>

      {/* RATING BREAKDOWN */}
      <div className="flex flex-col justify-center gap-3">
        {distribution.map((item) => (
          <div
            key={item.rating}
            className="grid grid-cols-[35px_1fr_35px] items-center gap-4"
          >
            <span className="text-[10px] text-[var(--muted)]">
              {copy.starLabel(item.rating)}
            </span>

            <div className="h-[5px] overflow-hidden rounded-full bg-[var(--border)]">
              <div
                className="h-full rounded-full bg-[var(--primary)] transition-all duration-500"
                style={{ width: `${item.percentage}%` }}
              />
            </div>

            <span className="text-right text-[10px] tabular-nums text-[var(--muted)]">
              {item.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
