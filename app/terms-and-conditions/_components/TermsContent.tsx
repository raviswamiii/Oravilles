import { cormorant } from "@/app/lib/fonts";
import {
  termsPageContent,
  termsSections,
} from "@/app/data/termsAndConditionsData";
import TermsTableOfContents from "@/app/terms-and-conditions/_components/TermsTableOfContents";
import TermsContactCard from "@/app/terms-and-conditions/_components/TermsContactCard";

/**
 * Full-bleed band holding the legal text: heading and section count, the
 * sticky table of contents, every numbered section, then the contact card.
 * Static.
 */
export default function TermsContent() {
  const { heading, sectionsLabel, readCarefully } = termsPageContent.contents;

  return (
    <section
      id="terms-content"
      className="relative left-1/2 flex w-screen -translate-x-1/2 border-t border-[var(--border)] bg-[var(--editorial-background)] px-[3vw] sm:px-[4vw] md:px-[6vw] lg:px-[8vw] xl:px-[10vw] py-10 lg:py-15 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1250px]">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2
              className={`${cormorant.className} text-4xl tracking-[-0.025em] sm:text-5xl`}
            >
              {heading}
            </h2>
          </div>

          <p className="text-xs text-[var(--foreground)]/55">
            {termsSections.length} {sectionsLabel}
            <span className="mx-2">/</span>
            {readCarefully}
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12">
          <TermsTableOfContents />

          <div className="space-y-4">
            {termsSections.map((section) => (
              <article
                id={`section-${section.id}`}
                key={section.id}
                className="scroll-mt-8 border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors duration-300 sm:p-9"
              >
                <div className="flex items-start gap-5 sm:gap-7">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[10px] font-medium text-[var(--primary)]">
                    {section.id}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={`${cormorant.className} text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-4xl`}
                    >
                      {section.title}
                    </h3>

                    <div className="mt-5 space-y-4">
                      {section.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-sm leading-[1.9] text-[var(--foreground)]/65"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}

            <TermsContactCard />
          </div>
        </div>
      </div>
    </section>
  );
}
