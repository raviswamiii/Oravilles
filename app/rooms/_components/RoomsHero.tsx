import Image from "next/image";
import { cormorant } from "@/app/lib/fonts";
import { roomsHero } from "@/app/data/roomsPageData";

// Full content width: the layout's side gutters are 3/4/6/8/10vw per breakpoint
const HERO_IMAGE_SIZES =
  "(min-width: 1280px) 80vw, (min-width: 1024px) 84vw, (min-width: 768px) 88vw, (min-width: 640px) 92vw, 94vw";

/**
 * Page title (the page's h1) over a full-width photo with the
 * "Your own kind of beautiful." line. Server Component, no state.
 * The photo is the page's LCP, so it loads eagerly at high priority.
 */
export default function RoomsHero() {
  return (
    <section className="pt-10 lg:pt-15">
      <div className="text-center">
        <h1
          className={`${cormorant.className} font-bold lg:font-semibold text-[clamp(3rem,10vw,5.5rem)] leading-none`}
        >
          {roomsHero.title}
        </h1>
      </div>

      <div className="group relative mt-5 h-[var(--hero-media-h-rooms)] overflow-hidden rounded-[25px] sm:mt-5 sm:rounded-[35px] lg:rounded-[45px]">
        <Image
          src={roomsHero.image}
          alt={roomsHero.imageAlt}
          fill
          sizes={HERO_IMAGE_SIZES}
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-5 p-6 text-white sm:flex-row sm:items-end sm:justify-between sm:p-10 lg:p-14">
          <div>
            <h2
              className={`${cormorant.className} text-[clamp(2.25rem,9vw,4.5rem)] font-medium leading-none`}
            >
              {roomsHero.heading}
              <span className="block italic">
                {roomsHero.highlightedHeading}
              </span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
