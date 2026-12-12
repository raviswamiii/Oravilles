"use client";

import FormMessage from "@/app/components/ui/FormMessage";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";

const { form: copy } = detailedRoomPageContent.reviews;

const FIELD_LABEL =
  "block text-[9px] font-semibold uppercase tracking-[0.16em]";
const NAME_MAX_LENGTH = 60;
const COMMENT_MAX_LENGTH = 1000;

/** What the visitor has typed so far (rating 0 = none chosen). */
export type ReviewDraft = { name: string; comment: string; rating: number };

type ReviewFormProps = {
  draft: ReviewDraft;
  onDraftChange: (changes: Partial<ReviewDraft>) => void;
  /** Validation message, "" when none. */
  error: string;
  onSubmit: () => void;
  onCancel: () => void;
};

/**
 * "How was your stay?" form: star rating, name and comment. The draft is
 * owned by the parent so it survives closing and reopening the form; this
 * component only owns the star being hovered.
 */
export default function ReviewForm({
  draft,
  onDraftChange,
  error,
  onSubmit,
  onCancel,
}: ReviewFormProps) {
  const [hoverRating, setHoverRating] = useState(0);
  const shownRating = hoverRating || draft.rating;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <div className="mb-14 border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
      <div className="mb-8">
        <h3 className={`${cormorant.className} text-4xl`}>{copy.heading}</h3>

        <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
          {copy.description}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-[750px]">
        {/* STAR SELECTOR */}
        <div className="mb-8">
          <p id="review-rating-label" className={`mb-4 ${FIELD_LABEL}`}>
            {copy.ratingLabel}
          </p>

          <div
            role="group"
            aria-labelledby="review-rating-label"
            className="flex items-center gap-2"
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-label={copy.rateLabel(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => onDraftChange({ rating: star })}
                className="p-1 transition-transform hover:scale-110"
              >
                <Star
                  size={27}
                  strokeWidth={1.5}
                  fill={star <= shownRating ? "currentColor" : "none"}
                  className={
                    star <= shownRating
                      ? "text-[var(--primary)]"
                      : "text-[var(--muted)]"
                  }
                />
              </button>
            ))}

            <span className="ml-3 text-[10px] text-[var(--muted)]">
              {draft.rating
                ? copy.ratingValue(draft.rating)
                : copy.ratingPlaceholder}
            </span>
          </div>
        </div>

        {/* NAME */}
        <div className="mb-6">
          <label htmlFor="review-name" className={`mb-3 ${FIELD_LABEL}`}>
            {copy.nameLabel}
          </label>

          <input
            id="review-name"
            type="text"
            value={draft.name}
            onChange={(event) => onDraftChange({ name: event.target.value })}
            placeholder={copy.namePlaceholder}
            maxLength={NAME_MAX_LENGTH}
            className="h-12 w-full border border-[var(--border)] bg-transparent px-4 text-xs outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--primary)]"
          />
        </div>

        {/* REVIEW */}
        <div className="mb-6">
          <label htmlFor="review-comment" className={`mb-3 ${FIELD_LABEL}`}>
            {copy.commentLabel}
          </label>

          <textarea
            id="review-comment"
            value={draft.comment}
            onChange={(event) => onDraftChange({ comment: event.target.value })}
            placeholder={copy.commentPlaceholder}
            rows={5}
            maxLength={COMMENT_MAX_LENGTH}
            className="w-full resize-none border border-[var(--border)] bg-transparent p-4 text-xs leading-7 outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--primary)]"
          />

          <p className="mt-2 text-right text-[9px] text-[var(--muted)]">
            {draft.comment.length}/{COMMENT_MAX_LENGTH}
          </p>
        </div>

        {error && (
          <FormMessage variant="box" className="mb-5">
            {error}
          </FormMessage>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-3 bg-[var(--foreground)] px-7 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--background)] transition-opacity hover:opacity-80"
          >
            {copy.submit}
            <ArrowUpRight size={15} />
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
          >
            {copy.cancel}
          </button>
        </div>
      </form>
    </div>
  );
}
