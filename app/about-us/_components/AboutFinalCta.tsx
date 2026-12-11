import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import { aboutUsFinalSection } from "@/app/data/aboutUsData";
import SectionHeading from "@/app/components/ui/SectionHeading";

/** Closing call to action linking to the room collection. Static. */
export default function AboutFinalCta() {
  return (
    <section className="px-5 py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
          <Compass size={25} strokeWidth={1.4} />
        </div>

        <SectionHeading>
          {aboutUsFinalSection.heading}
          <span className="block italic text-[var(--primary)]">
            {aboutUsFinalSection.highlightedHeading}
          </span>
        </SectionHeading>

        <Link
          href={aboutUsFinalSection.ctaHref}
          className="group mx-auto mt-9 inline-flex items-center gap-6 rounded-full bg-[var(--primary)] px-7 py-4 text-xs font-medium text-[var(--on-primary)] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:brightness-95 sm:text-sm"
        >
          {aboutUsFinalSection.ctaText}
          <span className="flex h-4 md:h-8 md:w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            <ArrowUpRight size={18} />
          </span>
        </Link>
      </div>
    </section>
  );
}
