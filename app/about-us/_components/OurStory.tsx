import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { aboutUsStory } from "@/app/data/aboutUsData";
import SectionHeading from "@/app/components/ui/SectionHeading";

/**
 * "Our story" editorial block: belief text, a tall centre image with a
 * caption, and the approach column with a link to the rooms. Static.
 */
export default function OurStory() {
  const { belief, mainImage, imageCaption, approach } = aboutUsStory;

  return (
    <section className="overflow-hidden py-12 lg:py-15 lg:mt-10">
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-12 sm:mb-16">
          <SectionHeading>
            {aboutUsStory.heading}
            <span className="italic text-[var(--primary)]">
              {" "}
              {aboutUsStory.highlightedHeading}
            </span>
          </SectionHeading>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Text (shows below the main image until lg) */}
          <div className="relative z-10 order-2 lg:order-none lg:col-span-3">
            <h3
              className={`${cormorant.className} text-3xl leading-[1.08] sm:text-4xl`}
            >
              {belief.heading}
            </h3>

            <p className="mt-5 text-sm leading-7 text-[var(--foreground)]/60">
              {belief.description}
            </p>

            <div className="mt-7 h-px w-14 bg-[var(--primary)]" />
          </div>

          {/* Main Image */}
          <div className="relative order-1 lg:order-none lg:col-span-6">
            <div className="group relative h-[390px] overflow-hidden sm:h-[430px] lg:h-[620px] rounded-[24px]">
              <Image
                src={mainImage.src}
                alt={mainImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>

            {/* Centered under the full-width image; from lg it hangs off the left edge */}
            <div className="absolute -bottom-5 left-1/2 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 bg-[var(--surface)] px-5 py-4 text-center sm:px-7 lg:-left-7 lg:max-w-none lg:translate-x-0 lg:text-left">
              <p className={`${cormorant.className} text-2xl italic sm:text-3xl`}>
                {imageCaption}
              </p>
            </div>
          </div>

          {/* Right Image + Text */}
          <div className="order-3 flex flex-col gap-7 lg:order-none lg:col-span-3 lg:pl-3">
            <div className="relative h-[220px] overflow-hidden sm:h-[280px] lg:h-[250px] rounded-[24px]">
              <Image
                src={approach.image.src}
                alt={approach.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div>
              <h3
                className={`${cormorant.className} text-3xl leading-tight sm:text-4xl`}
              >
                {approach.heading}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[var(--foreground)]/60">
                {approach.description}
              </p>

              <Link
                href={approach.ctaHref}
                className="group mt-6 inline-flex items-center gap-3 border-b border-[var(--foreground)]/30 pb-2 text-[9px] font-semibold uppercase tracking-[0.2em] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                {approach.ctaText}
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
