import Image from "next/image";
import { cormorant } from "@/app/lib/fonts";
import { aboutUsHero } from "@/app/data/aboutUsData";

/**
 * About page hero: the page's <h1>, a three-image gallery of stay
 * highlights and a short intro line. Static Server Component.
 */
export default function AboutHero() {
  return (
    <section className="pt-10 lg:pt-15">
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-10 lg:mb-16 text-center">
          <h1
            className={`${cormorant.className} font-bold lg:font-semibold text-[clamp(3rem,10vw,5.5rem)] leading-none`}
          >
            {aboutUsHero.heading}
          </h1>
        </div>

        {/* Three Image Gallery */}
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-3 lg:gap-7">
          {aboutUsHero.stayHighlights.map((item, index) => (
            <div className="group" key={item.title}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="text-center w-full">
                  <h2
                    className={`${cormorant.className} text-2xl leading-none sm:text-[27px]`}
                  >
                    {item.title}
                  </h2>
                </div>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] sm:aspect-[16/10] lg:aspect-[1.12/1]">
                {/* All three sit above the fold on desktop; the first is the LCP image */}
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  loading="eager"
                  fetchPriority={index === 0 ? "high" : "auto"}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 border-t border-[var(--border)] text-center sm:mt-9 sm:pt-2">
          <p className="mx-auto mt-2 lg:mt-3 max-w-xl text-xs leading-6 text-[var(--foreground)]/60 sm:text-sm">
            {aboutUsHero.description}
          </p>
        </div>
      </div>
    </section>
  );
}
