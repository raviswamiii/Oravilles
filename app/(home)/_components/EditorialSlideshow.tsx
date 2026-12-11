"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { editorialShowcaseData } from "@/app/data/homePageData";
import SectionHeading from "@/app/components/ui/SectionHeading";

const { slides } = editorialShowcaseData;
const SLIDE_COUNT = slides.length;
const SLIDE_INTERVAL_MS = 3000;

// Card offsets by distance from the front card (0 = front), fanned out
// behind it like a hand of playing cards
const CARD_TRANSFORMS = [
  "translate3d(0px, 0px, 0) rotate(0deg) scale(1)",
  "translate3d(12px, -11px, 0) rotate(2deg) scale(0.985)",
  "translate3d(23px, -21px, 0) rotate(3.8deg) scale(0.97)",
  "translate3d(33px, -30px, 0) rotate(5.5deg) scale(0.955)",
];

const CARD_IMAGE_SIZES = "(min-width: 640px) 560px, 94vw";

/**
 * The brand-story carousel: slide text on one side, a stacked deck of
 * photo cards on the other. Clicking a card behind brings it to the front.
 *
 * Owns the active slide and whether the carousel is "held" (hovered or
 * focused). It auto-advances every 3s unless held or the visitor prefers
 * reduced motion; while held, slide changes are announced politely.
 */
export default function EditorialSlideshow() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHeld, setIsHeld] = useState(false);

  useEffect(() => {
    if (isHeld) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % SLIDE_COUNT);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [isHeld]);

  const currentSlide = slides[activeSlide];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={editorialShowcaseData.carouselLabel}
      onMouseEnter={() => setIsHeld(true)}
      onMouseLeave={() => setIsHeld(false)}
      onFocus={() => setIsHeld(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsHeld(false);
        }
      }}
      className="relative lg:w-full pr-[3vw] sm:px-[4vw] md:px-[6vw] lg:px-[8vw] xl:px-[10vw] flex flex-col justify-center items-center gap-10 lg:grid lg:grid-cols-2 lg:gap-16"
    >
      {/* Slide text; the key replays the enter animation on every change */}
      <div
        key={`content-${activeSlide}`}
        role="group"
        aria-roledescription="slide"
        aria-label={`${activeSlide + 1} of ${SLIDE_COUNT}`}
        aria-live={isHeld ? "polite" : "off"}
        className="editorial-slide-content order-2 flex flex-col w-fit items-start lg:order-1"
      >
        <SectionHeading className="max-w-[550px]">
          {currentSlide.title}
          <span className="block italic text-[var(--primary)]">
            {currentSlide.highlight}
          </span>
        </SectionHeading>

        <p className="mt-5 max-w-[440px] text-sm leading-7 text-[var(--foreground)]/65 sm:text-base sm:leading-7">
          {currentSlide.description}
        </p>

        <Link
          href={editorialShowcaseData.ctaHref}
          className="group mt-7 inline-flex items-center gap-6 border-b border-[var(--primary)]/60 pb-2 text-[var(--foreground)]"
        >
          <span className="text-[10px] font-medium tracking-[0.22em] sm:text-[11px]">
            {editorialShowcaseData.ctaLabel}
          </span>

          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--primary)]/60 text-[var(--primary)] transition-all duration-300 group-hover:bg-[var(--primary)] group-hover:text-[var(--on-primary)]">
            <ArrowUpRight
              size={19}
              strokeWidth={1.4}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </span>
        </Link>
      </div>

      {/* Stacked card deck */}
      <div className="order-1 flex w-full justify-center lg:order-2 lg:justify-end">
        <div className="relative w-full max-w-[560px]">
          {/* Decorative backplate (outer arch) */}
          <div
            className="absolute -right-5 -top-5 h-[95%] w-[95%] rounded-t-[280px] border border-[var(--primary)]/30 sm:-right-7 sm:-top-5"
            style={{
              background: "var(--editorial-background)",
              transform: "rotate(11deg)",
            }}
          />

          <div className="editorial-card-deck relative z-10 h-[360px] w-full sm:h-[440px] lg:h-[600px]">
            {slides.map((slide, index) => {
              const position = (index - activeSlide + SLIDE_COUNT) % SLIDE_COUNT;
              const isActive = position === 0;

              return (
                <div
                  key={slide.image}
                  onClick={() => !isActive && setActiveSlide(index)}
                  className={`editorial-stack-card absolute inset-0 overflow-hidden rounded-t-[280px] rounded-b-sm border ${
                    isActive
                      ? "z-10 border-white/40 shadow-[0_28px_65px_-20px_rgba(35,25,18,0.42)]"
                      : "border-white/30 shadow-[0_12px_30px_-15px_rgba(35,25,18,0.3)]"
                  } ${isActive ? "cursor-default" : "cursor-pointer"}`}
                  style={{
                    zIndex: SLIDE_COUNT - position,
                    transform: CARD_TRANSFORMS[position],
                    filter: isActive ? "brightness(1)" : "brightness(0.82)",
                  }}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    sizes={CARD_IMAGE_SIZES}
                    draggable={false}
                    className={`object-cover ${
                      isActive ? "editorial-active-image" : ""
                    }`}
                  />

                  {/* Only the front card gets the caption */}
                  {isActive && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/75" />

                      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                        <div className="flex items-end justify-between gap-3">
                          <p
                            className={`${cormorant.className} max-w-[340px] text-3xl leading-[1.08] text-white sm:text-4xl`}
                          >
                            {slide.caption}
                          </p>
                        </div>

                        <div className="mt-5 h-px w-full bg-white/30" />

                        <p className="mt-3 text-[9px] tracking-[0.23em] text-white/65">
                          {editorialShowcaseData.captionLabel}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
