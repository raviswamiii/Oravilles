import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { faqsPageContent } from "@/app/data/faqsData";

/** Full-colour closing panel inviting visitors to contact the team. Static. */
export default function FaqBottomCta() {
  const { heading, highlightedHeading, description, ctaText } =
    faqsPageContent.bottomCTA;

  return (
    <section className="pb-10">
      <div className="relative mx-auto max-w-[1350px] overflow-hidden rounded-3xl bg-[var(--primary)] px-7 py-12 text-[var(--on-primary)] sm:rounded-[35px] sm:px-12 sm:py-16 lg:px-20 lg:py-20">
        {/* Decorative Elements */}
        <div className="pointer-events-none absolute -right-10 -top-24 text-[270px] font-light leading-none text-white/[0.07]">
          ✳
        </div>

        <div className="pointer-events-none absolute -bottom-20 -left-10 h-60 w-60 rounded-full border border-white/15" />

        <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              className={`${cormorant.className} text-5xl font-medium leading-[0.95] sm:text-6xl lg:text-7xl`}
            >
              {heading}
              <span className="block italic text-white/75">
                {highlightedHeading}
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-white/75">
              {description}
            </p>
          </div>

          <Link
            href="/contact-us"
            className="group inline-flex w-fit shrink-0 items-center gap-8 rounded-full bg-white py-2 pl-6 pr-2 text-sm font-medium text-[var(--primary)] hover:shadow-xl"
          >
            {ctaText}
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--on-primary)]">
              <ArrowUpRight
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                size={20}
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
