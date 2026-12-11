"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { cormorant } from "@/app/lib/fonts";
import { featuredExperiencesData } from "@/app/data/homePageData";

type ExperienceGalleryProps = {
  /** Section title, rendered on the server and passed through. */
  heading: ReactNode;
  /** Card shown after the experiences (server-rendered). */
  promo: ReactNode;
};

const { categories, experiences } = featuredExperiencesData;

// Matches the grid: 1 / 2 (sm) / 3 (lg) / 4 (xl) columns of the content width
const CARD_IMAGE_SIZES =
  "(min-width: 1280px) 20vw, (min-width: 1024px) 28vw, (min-width: 640px) 46vw, 94vw";

/**
 * Category tabs and the experience cards for the chosen category.
 * Owns the active category; everything static comes in as props so it
 * stays server-rendered.
 */
export default function ExperienceGallery({
  heading,
  promo,
}: ExperienceGalleryProps) {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <>
      <div className="mb-6 lg:mb-8 text-center">
        {heading}

        {/* Category Tabs */}
        <div className="mx-auto mt-8 flex w-fit max-w-full flex-nowrap overflow-x-auto hide-scrollbar items-center gap-1 sm:gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 p-1.5 shadow-lg backdrop-blur-md transition-colors duration-500">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap rounded-full px-3 sm:px-5 lg:px-7 py-2.5 sm:py-3 text-xs sm:text-sm transition-all duration-300 ${
                activeCategory === category
                  ? "bg-[var(--primary)] text-[var(--on-primary)] shadow-md"
                  : "text-[var(--foreground)]/65 hover:bg-[var(--background)] hover:text-[var(--foreground)]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Experience Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {experiences
          .filter((experience) => experience.category === activeCategory)
          .map((experience) => (
            <div
              key={experience.id}
              className="group overflow-hidden rounded-3xl lg:rounded-4xl border border-[var(--border)]/60 bg-[var(--surface)] shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-44 lg:h-64 overflow-hidden">
                <Image
                  src={experience.image}
                  alt={experience.name}
                  fill
                  sizes={CARD_IMAGE_SIZES}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-4 lg:p-5">
                <h3
                  className={`${cormorant.className} text-[clamp(1.6rem,2vw,2.2rem)] truncate font-medium leading-none`}
                >
                  {experience.name}
                </h3>

                <p className="mt-1 flex items-center gap-2 text-[13px] text-[var(--foreground)]/60">
                  {experience.description}
                </p>
              </div>
            </div>
          ))}

        {promo}
      </div>
    </>
  );
}
