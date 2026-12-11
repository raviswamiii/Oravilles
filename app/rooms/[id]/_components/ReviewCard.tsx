import { Star, Trash2 } from "lucide-react";
import type { RoomReview } from "@/app/data/roomReviewsData";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";

const { list: copy } = detailedRoomPageContent.reviews;

type ReviewCardProps = {
  review: RoomReview;
  /** The signed-in visitor wrote it, so it may be deleted. */
  canDelete: boolean;
  /** The "Delete? Delete / Keep" confirmation is showing. */
  isConfirmingDelete: boolean;
  onRequestDelete: () => void;
  onConfirmDelete: () => void;
  onCancelDelete: () => void;
};

// "Giulia Romano" -> "GR"
const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

/**
 * One guest review with the author's initials and, on the visitor's own
 * review, a delete button with an inline confirmation. Stateless.
 */
export default function ReviewCard({
  review,
  canDelete,
  isConfirmingDelete,
  onRequestDelete,
  onConfirmDelete,
  onCancelDelete,
}: ReviewCardProps) {
  return (
    <article className="min-w-0 border-t border-[var(--border)] py-7">
      {/* REVIEWER */}
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-xs font-semibold uppercase">
            {getInitials(review.name)}
          </div>

          <div className="min-w-0">
            <p className="text-xs font-semibold [overflow-wrap:anywhere]">
              {review.name}
            </p>
            <p className="mt-1 text-[10px] text-[var(--muted)]">
              {review.date}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <div className="flex items-center gap-1">
            <Star size={12} fill="currentColor" className="text-[var(--primary)]" />
            <span className="text-[11px] font-semibold">{review.rating}.0</span>
          </div>

          {canDelete &&
            (isConfirmingDelete ? (
              <div
                role="group"
                aria-label={copy.confirmDeleteLabel}
                className="flex items-center gap-2 text-[11px]"
              >
                <span className="text-[var(--muted)]">
                  {copy.confirmDeletePrompt}
                </span>
                <button
                  type="button"
                  onClick={onConfirmDelete}
                  className="rounded-full bg-[var(--primary)] px-3 py-1.5 font-semibold text-[var(--on-primary)]"
                >
                  {copy.confirmDelete}
                </button>
                <button
                  type="button"
                  // The safe choice takes focus when the question appears
                  autoFocus
                  onClick={onCancelDelete}
                  className="rounded-full border border-[var(--border)] px-3 py-1.5 font-semibold"
                >
                  {copy.keep}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onRequestDelete}
                title={copy.deleteTitle}
                aria-label={copy.deleteLabel(review.name)}
                className="group flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)]"
              >
                <Trash2
                  size={13}
                  strokeWidth={1.6}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
              </button>
            ))}
        </div>
      </div>

      {/* REVIEW TEXT */}
      <p className="max-w-[550px] text-xs leading-[2] text-[var(--muted)] [overflow-wrap:anywhere]">
        {review.comment}
      </p>
    </article>
  );
}
