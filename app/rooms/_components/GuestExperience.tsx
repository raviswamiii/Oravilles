import Image from "next/image";
import { Star } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import {
  guestExperienceContent,
  guestReviews,
} from "@/app/data/roomsPageData";
import SectionHeading from "@/app/components/ui/SectionHeading";

type GuestReview = (typeof guestReviews)[number];

const featuredReviews = guestReviews.filter((review) => review.featured);
const otherReviews = guestReviews.filter((review) => !review.featured);

/** Row of gold stars, one per rating point. */
function StarRow({ count, size }: { count: number; size: number }) {
  return Array.from({ length: count }, (_, index) => (
    <Star key={index} size={size} fill="currentColor" strokeWidth={1} />
  ));
}

/** Large photo story (7 of 12 columns on desktop). */
function FeaturedStory({ review }: { review: GuestReview }) {
  return (
    <div className="group relative min-h-[480px] overflow-hidden rounded-[26px] lg:col-span-7 lg:min-h-[550px]">
      <Image
        src={review.image}
        alt={review.alt}
        fill
        sizes="(min-width: 1024px) 50vw, 94vw"
        className="object-cover transition-transform duration-1000 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 via-[40%] to-black/10" />

      {/* Top Label */}
      <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-4 py-2 backdrop-blur-md sm:left-4 sm:top-4">
        <span className="h-1.5 w-1.5 rounded-full bg-white" />
        <span className="text-[10px] leading-none text-white">
          {review.label}
        </span>
      </div>

      {/* Review Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-10 lg:p-4">
        <div className="mb-5 flex gap-1 text-[#e6b77c]">
          <StarRow count={review.rating} size={13} />
        </div>

        <h3
          className={`${cormorant.className} max-w-[650px] text-3xl leading-[1.1] sm:text-4xl lg:text-[52px]`}
        >
          {`"${review.review}"`}
        </h3>

        <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/30 pt-5">
          <p className="text-xs font-medium tracking-wide">{review.guest}</p>

          <p className="text-[9px] tracking-[0.15em] text-white/60">
            {guestExperienceContent.reviewBadge}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Smaller photo moment in the right-hand column. */
function GuestMoment({ review }: { review: GuestReview }) {
  return (
    <div className="group relative min-h-[310px] overflow-hidden rounded-[26px] sm:min-h-[350px] lg:min-h-0 lg:flex-1">
      <Image
        src={review.image}
        alt={review.alt}
        fill
        sizes="(min-width: 1024px) 36vw, (min-width: 640px) 46vw, 94vw"
        className="object-cover transition-transform duration-1000 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 via-[50%] to-black/10" />

      <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-4">
        <div className="mb-3 flex gap-1 text-[#e6b77c]">
          <StarRow count={review.rating} size={11} />
        </div>

        <p
          className={`${cormorant.className} text-2xl leading-[1.1] sm:text-3xl`}
        >
          {`"${review.review}"`}
        </p>

        <p className="mt-2 text-[10px] tracking-wide text-white/65">
          — {review.guest}
        </p>
      </div>
    </div>
  );
}

/**
 * "Memories made with us.": one featured guest story beside smaller
 * moments, full-bleed across the page. Server Component, no state.
 */
export default function GuestExperience() {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 editorial-showcase overflow-hidden px-[3vw] sm:px-[4vw] md:px-[6vw] lg:px-[8vw] xl:px-[10vw] py-10 lg:py-15 mb-10 text-[var(--foreground)] transition-colors duration-500">
      <div className="mx-auto w-full max-w-[1350px]">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end">
          <div>
            <SectionHeading>
              {guestExperienceContent.heading}
              <span className="block italic text-[var(--primary)]">
                {guestExperienceContent.highlightedHeading}
              </span>
            </SectionHeading>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {featuredReviews.map((review) => (
            <FeaturedStory key={review.id} review={review} />
          ))}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {otherReviews.map((review) => (
              <GuestMoment key={review.id} review={review} />
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 pt-6 sm:flex-row">
          <p className="max-w-md text-center text-xs leading-6 tracking-wide text-[var(--foreground)]/50 sm:text-left">
            {guestExperienceContent.bottomMessage}
          </p>
        </div>
      </div>
    </section>
  );
}
