import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { bookingGuidePageData } from "@/app/data/bookingGuideData";

/**
 * Full-width image hero with the page's <h1> and a jump link to the
 * steps. Static Server Component.
 */
export default function GuideHero() {
  const { hero } = bookingGuidePageData;

  return (
    <section className="pt-10 lg:pt-15">
      <div className="mx-auto max-w-[1450px]">
        <div className="relative h-[var(--hero-media-h)] min-h-[420px] overflow-hidden rounded-4xl">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/10" />

          <div className="relative flex h-full flex-col justify-between p-5 text-white sm:p-10 lg:p-16">
            <div className="flex items-center justify-between gap-3">
              <span className="border border-white/40 px-3 py-2 text-[9px] uppercase tracking-[0.18em] sm:px-4 sm:text-[9px] sm:tracking-[0.22em]">
                {hero.badge}
              </span>

              <span className="hidden text-[9px] uppercase tracking-[0.2em] text-white/65 sm:block">
                {hero.tagline}
              </span>
            </div>

            <div>
              <h1
                className={`${cormorant.className} text-[clamp(2.75rem,9vw,5.5rem)] font-bold leading-[0.95] sm:font-semibold`}
              >
                {hero.title}
                <br />
                <span className="italic">{hero.highlightedTitle}</span>
              </h1>

              <div className="mt-5 flex flex-col justify-between gap-4 sm:mt-9 sm:flex-row sm:items-end sm:gap-7">
                <p className="max-w-[390px] text-sm leading-6 text-white/75">
                  {hero.description}
                </p>

                <a
                  href="#how-it-works"
                  className="inline-flex w-fit items-center gap-3 border-b border-white/60 pb-2 text-[9px] font-semibold uppercase tracking-[0.2em] sm:pb-3 sm:text-[9px]"
                >
                  {hero.ctaText}
                  <ArrowDown size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
