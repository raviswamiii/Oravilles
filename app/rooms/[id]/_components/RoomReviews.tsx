"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/app/components/ui/SectionHeading";
import { useCurrentUser, useSignInGate } from "@/app/lib/auth";
import { saveUserReviews, useUserReviews } from "@/app/lib/roomReviews";
import {
  getBuiltInReviews,
  type RoomReview,
} from "@/app/data/roomReviewsData";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import RatingOverview from "@/app/rooms/[id]/_components/RatingOverview";
import ReviewForm, {
  type ReviewDraft,
} from "@/app/rooms/[id]/_components/ReviewForm";
import ReviewList from "@/app/rooms/[id]/_components/ReviewList";

const { reviews: copy } = detailedRoomPageContent;

const EMPTY_DRAFT: ReviewDraft = { name: "", comment: "", rating: 0 };

/**
 * "Guest reviews" section: rating overview, the write-a-review form and
 * the review list. Owns whether the form is open, the review draft (kept
 * while the form is closed), its validation error and whether every
 * review is shown. Visitor reviews are stored per room in this browser
 * (see app/lib/roomReviews.ts); writing one needs an account.
 */
export default function RoomReviews({ roomId }: { roomId: number }) {
  const currentUser = useCurrentUser();
  const requireSignIn = useSignInGate();
  const userReviews = useUserReviews(roomId);

  // Visitor reviews first, then the room's built-in reviews
  const reviews = useMemo(
    () => [...userReviews, ...getBuiltInReviews(roomId)],
    [userReviews, roomId],
  );

  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState<ReviewDraft>(EMPTY_DRAFT);
  const [error, setError] = useState("");
  const [showAll, setShowAll] = useState(false);

  const toggleForm = () => {
    if (showForm) {
      setShowForm(false);
      return;
    }

    if (!requireSignIn(copy.signInPrompt)) return;

    // Start with the account name; the guest can still edit it
    if (!draft.name && currentUser) {
      setDraft((current) => ({ ...current, name: currentUser.name }));
    }
    setShowForm(true);
  };

  const submitReview = () => {
    if (!currentUser) {
      requireSignIn(copy.signInPrompt);
      return;
    }

    const name = draft.name.trim();
    const comment = draft.comment.trim();

    if (!name || !comment || draft.rating === 0) {
      setError(copy.form.incomplete);
      return;
    }

    const newReview: RoomReview = {
      id: Date.now(),
      name,
      date: new Date().toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
      rating: draft.rating,
      comment,
      authorEmail: currentUser.email,
    };

    saveUserReviews(roomId, [newReview, ...userReviews]);
    setDraft(EMPTY_DRAFT);
    setError("");
    setShowForm(false);
    setShowAll(true);
  };

  const deleteReview = (reviewId: RoomReview["id"]) =>
    saveUserReviews(
      roomId,
      userReviews.filter((review) => review.id !== reviewId),
    );

  return (
    <section id="reviews" className="py-10 lg:py-15">
      <div>
        {/* SECTION HEADER */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <SectionHeading>
              {copy.heading}
              <span className="text-[var(--primary)]">.</span>
            </SectionHeading>

            <p className="mt-4 max-w-[480px] text-sm leading-7 text-[var(--muted)]">
              {copy.description}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleForm}
            className="inline-flex h-12 items-center justify-center gap-3 self-start border border-[var(--foreground)] px-6 text-[10px] font-semibold uppercase tracking-[0.14em] transition-all hover:bg-[var(--foreground)] hover:text-[var(--background)] sm:self-auto"
          >
            {showForm ? copy.closeForm : copy.write}
            <ArrowUpRight size={15} />
          </button>
        </div>

        <RatingOverview reviews={reviews} />

        {showForm && (
          <ReviewForm
            draft={draft}
            onDraftChange={(changes) =>
              setDraft((current) => ({ ...current, ...changes }))
            }
            error={error}
            onSubmit={submitReview}
            onCancel={() => {
              setShowForm(false);
              setError("");
            }}
          />
        )}

        <ReviewList
          reviews={reviews}
          viewerEmail={currentUser?.email ?? null}
          showAll={showAll}
          onToggleShowAll={() => setShowAll((current) => !current)}
          onDelete={deleteReview}
        />
      </div>
    </section>
  );
}
