import Image from "next/image";
import { cormorant } from "@/app/lib/fonts";
import { homeHeroData } from "@/app/data/homePageData";
import HeroSearch from "@/app/(home)/_components/HeroSearch";

// The hero spans the content column: the viewport minus the layout's
// side padding (3vw / 4vw / 6vw / 8vw / 10vw per side)
const HERO_IMAGE_SIZES =
  "(min-width: 1280px) 80vw, (min-width: 1024px) 84vw, (min-width: 768px) 88vw, (min-width: 640px) 92vw, 94vw";

const fadeIn = (gradient: string) => ({
  maskImage: gradient,
  WebkitMaskImage: gradient,
});

/**
 * Home hero: tagline, the animated "Dream Stay" title and the wide hero
 * image with the search bar overlapping its bottom edge.
 *
 * Server Component; only the search (HeroSearch) ships JS. The image is
 * the page's LCP element, so it loads eagerly with high fetch priority.
 */
export default function HeroSection() {
  return (
    <section className="flex flex-col items-center pt-10 lg:pt-15 pb-[calc(var(--hero-media-h-plain)+2rem)]">
      <p
        className={`${cormorant.className} text-xl sm:text-2xl lg:text-3xl font-bold tracking-wide italic`}
      >
        {homeHeroData.tagline}
      </p>

      <div className="relative w-full flex flex-col items-center mt-2">
        <div className="relative z-0 overflow-hidden">
          <h1
            className={`${cormorant.className} dream-stay-animation font-bold lg:font-semibold text-[clamp(3.5rem,13vw,7.5rem)] leading-none`}
          >
            {homeHeroData.title}
          </h1>
        </div>

        <div className="absolute top-[95%] z-10 w-full">
          <div className="relative h-[var(--hero-media-h-plain)] w-full overflow-hidden rounded-4xl lg:rounded-[50px] border border-[var(--border)]/70 transition-colors duration-500">
            <Image
              src={homeHeroData.image}
              alt={homeHeroData.imageAlt}
              fill
              sizes={HERO_IMAGE_SIZES}
              loading="eager"
              fetchPriority="high"
              className="object-cover"
              style={fadeIn("linear-gradient(to bottom, transparent 0%, black 40%)")}
            />

            <div
              className="hero-glass absolute inset-x-0 top-0 h-[40%] bg-[rgb(var(--glass)/0.16)] backdrop-blur-sm lg:backdrop-blur-md transition-colors duration-500"
              style={fadeIn(
                "linear-gradient(to bottom, black 0%, black 35%, transparent 100%)",
              )}
            />
          </div>

          <HeroSearch />
        </div>
      </div>
    </section>
  );
}
