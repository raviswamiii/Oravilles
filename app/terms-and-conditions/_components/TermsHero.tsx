import { ArrowRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import {
  termsDocumentInfo,
  termsPageContent,
} from "@/app/data/termsAndConditionsData";
import SectionHeading from "@/app/components/ui/SectionHeading";

/**
 * Terms hero: the page's <h1> and intro on the left, a "document" card
 * with the effective date and version on the right. Static.
 */
export default function TermsHero() {
  const { hero, documentCard } = termsPageContent;

  return (
    <section className="py-10 lg:py-15">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          {/* Left content */}
          <div className="relative z-10">
            <h1
              className={`${cormorant.className} font-bold lg:font-semibold text-[clamp(3rem,10vw,5.5rem)] leading-none`}
            >
              {hero.title}
              <br />
              <span className="italic text-[var(--primary)]">
                {hero.highlightedTitle}
              </span>
            </h1>

            <p className="mt-4 lg:mt-9 max-w-[440px] text-sm leading-8 text-[var(--foreground)]/65">
              {hero.description}
            </p>

            <a
              href="#terms-content"
              className="group mt-9 inline-flex items-center gap-4 border-b border-[var(--primary)] pb-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-[var(--primary)] transition-colors hover:opacity-65"
            >
              {hero.ctaText}
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Right document card */}
          <div className="relative mx-auto w-full max-w-[440px] lg:ml-auto">
            <div className="relative overflow-hidden border border-[var(--border)] bg-[var(--surface)] p-7 text-[var(--foreground)] shadow-[0_20px_60px_rgba(0,0,0,0.06)] sm:p-10">
              <div className="relative z-10">
                <SectionHeading>
                  {documentCard.title[0]}
                  <br />
                  {documentCard.title[1]}
                </SectionHeading>

                <p className="mt-5 max-w-[240px] text-[11px] leading-6 text-[var(--foreground)]/55">
                  {documentCard.description}
                </p>
              </div>

              <div className="mt-14 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-6">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.17em] text-[var(--foreground)]/45">
                    {documentCard.effectiveDateLabel}
                  </p>
                  <p className="mt-2 text-xs font-medium">
                    {termsDocumentInfo.effectiveDate}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[9px] uppercase tracking-[0.17em] text-[var(--foreground)]/45">
                    {documentCard.versionLabel}
                  </p>
                  <p className="mt-2 text-xs font-medium">
                    {termsDocumentInfo.version}
                  </p>
                </div>
              </div>

              {/* Subtle watermark */}
              <span
                aria-hidden="true"
                className={`${cormorant.className} pointer-events-none absolute -bottom-12 -right-3 text-[180px] leading-none text-[var(--primary)]/[0.06]`}
              >
                01
              </span>
            </div>

            {/* Decorative accent */}
            <div className="absolute -right-2 -top-2 -z-10 h-full w-full border border-[var(--primary)]/35" />
          </div>
        </div>
      </div>
    </section>
  );
}
