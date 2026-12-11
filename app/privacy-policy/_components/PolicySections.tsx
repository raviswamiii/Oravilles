import { cormorant } from "@/app/lib/fonts";
import {
  privacyPolicyIntroduction,
  privacySections,
} from "@/app/data/privacyPolicyData";
import SectionHeading from "@/app/components/ui/SectionHeading";

/**
 * The policy itself: a two-column grid of sections, each with a short
 * description, labelled items and an optional note. A lone last section
 * spans both columns. Static.
 */
export default function PolicySections() {
  const hasOddCount = privacySections.length % 2 !== 0;

  return (
    <section id="policy" className="scroll-mt-16 py-10 lg:py-15">
      <div className="mx-auto max-w-[1350px]">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 lg:flex-row lg:items-end lg:gap-7">
          <div>
            <SectionHeading>
              {privacyPolicyIntroduction.heading[0]}
              <br />
              <span className="italic text-[var(--primary)]">
                {privacyPolicyIntroduction.heading[1]}
              </span>
            </SectionHeading>
          </div>
        </div>

        <div className="grid gap-x-10 gap-y-0 lg:grid-cols-2 lg:gap-x-16">
          {privacySections.map((section, index) => {
            const spansBoth = hasOddCount && index === privacySections.length - 1;

            return (
              <article
                id={section.id}
                key={section.id}
                className={`scroll-mt-24 border-t border-[var(--border)] py-8 sm:py-12 ${
                  spansBoth ? "lg:col-span-2" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="min-w-0">
                    <h3
                      className={`${cormorant.className} text-3xl font-medium leading-[1.05] sm:text-4xl`}
                    >
                      {section.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 max-w-[570px] text-sm leading-7 text-[var(--foreground)]/60">
                  {section.description}
                </p>

                <div className="mt-7 space-y-0">
                  {section.items.map((item) => (
                    <div
                      key={item.title}
                      className="grid grid-cols-1 gap-2 border-t border-[var(--border)]/70 py-4 md:grid-cols-[145px_minmax(0,1fr)] md:gap-5"
                    >
                      <h4 className="text-sm font-semibold">{item.title}</h4>

                      <p className="text-sm leading-7 text-[var(--foreground)]/55">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                {section.note && (
                  <p className="mt-5 border-l-2 border-[var(--primary)] pl-4 text-sm leading-7 text-[var(--foreground)]/55">
                    {section.note}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
