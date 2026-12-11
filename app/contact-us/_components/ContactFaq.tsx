import { Plus } from "lucide-react";
import { contactUsPageData } from "@/app/data/contactUsData";
import SectionHeading from "@/app/components/ui/SectionHeading";

/**
 * "A few things you might wonder" accordion. Uses native <details>, so it
 * opens and closes without any JavaScript. Static Server Component.
 */
export default function ContactFaq() {
  const { heading, highlight, description, footnote, items } =
    contactUsPageData.faqSection;

  return (
    <section className="mx-auto max-w-[1400px] py-10 lg:pt-15">
      <div className="grid grid-cols-1 gap-12 xl:grid-cols-12 xl:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading className="max-w-md">
            {heading}
            <span className="block italic text-[var(--primary)]">{highlight}</span>
          </SectionHeading>

          <p className="mt-6 max-w-sm text-sm leading-7 text-[var(--foreground)]/55">
            {description}
          </p>

          <p className="mt-8 text-xs text-[var(--foreground)]/45">{footnote}</p>
        </div>

        <div className="lg:col-span-7">
          <div className="border-t border-[var(--border)]">
            {items.map((item, index) => (
              <details
                key={item.question}
                className="group border-b border-[var(--border)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 [&::-webkit-details-marker]:hidden">
                  <div className="flex items-start gap-5">
                    <span className="mt-1 text-[10px] font-medium tabular-nums text-[var(--primary)]">
                      0{index + 1}
                    </span>

                    <h3 className="text-sm font-medium text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)] sm:text-base">
                      {item.question}
                    </h3>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)]/55 transition-all duration-300 group-open:rotate-45 group-open:border-[var(--primary)] group-open:text-[var(--primary)]">
                    <Plus size={15} strokeWidth={1.5} />
                  </span>
                </summary>

                <div className="pb-7 pl-10 pr-12">
                  <p className="max-w-xl text-xs leading-7 text-[var(--foreground)]/55 sm:text-sm">
                    {item.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
