import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { featuredExperiencesData } from "@/app/data/homePageData";
import SectionHeading from "@/app/components/ui/SectionHeading";
import ExperienceGallery from "@/app/(home)/_components/ExperienceGallery";

const { heading, promotion } = featuredExperiencesData;

/**
 * "Discover Our Experiences": category tabs over a grid of experience
 * cards, closed by a promo card linking to the rooms.
 *
 * Server Component. The tabs need state, so ExperienceGallery is the
 * client island; the heading and promo card are rendered here and passed in.
 */
export default function FeaturedExperiences() {
  return (
    <section className="w-full bg-[var(--background)] text-[var(--foreground)] pt-12 lg:py-15 lg:mt-10 transition-colors duration-500">
      <ExperienceGallery
        heading={<SectionHeading className="mb-10">{heading}</SectionHeading>}
        promo={<PromoCard />}
      />
    </section>
  );
}

function PromoCard() {
  return (
    <div className="relative flex flex-col overflow-hidden rounded-3xl lg:rounded-[35px] bg-[var(--primary)] p-7 lg:p-8 text-[var(--on-primary)] shadow-lg transition-all duration-500">
      <h3
        className={`${cormorant.className} text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight`}
      >
        {promotion.title}
      </h3>

      <p className="mt-5 max-w-[220px] text-sm sm:text-base leading-relaxed text-white/85">
        {promotion.description}
      </p>

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-8 text-[180px] text-white/[0.08]"
      >
        ✦
      </div>

      <Link
        href={promotion.href}
        className="group absolute bottom-7 right-7 flex h-12 w-12 lg:h-14 lg:w-14 items-center justify-center rounded-full bg-white text-[var(--primary)] shadow-md transition-transform duration-300"
        aria-label={promotion.linkLabel}
      >
        <ArrowUpRight
          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          size={27}
        />
      </Link>
    </div>
  );
}
