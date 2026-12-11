import { Heart, Leaf, Sparkles } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { aboutUsValues } from "@/app/data/aboutUsData";
import SectionHeading from "@/app/components/ui/SectionHeading";

// One icon per value, in the same order as the data
const valueIcons = [Heart, Sparkles, Leaf];

/**
 * Full-bleed "brand philosophy" band listing the numbered values.
 * Static Server Component.
 */
export default function BrandValues() {
  return (
    <section className="relative left-1/2 flex w-screen -translate-x-1/2 editorial-showcase overflow-hidden px-[3vw] sm:px-[4vw] md:px-[6vw] lg:px-[8vw] xl:px-[10vw] py-10 lg:py-15 text-[var(--foreground)] transition-colors duration-500">
      <div className="mx-auto max-w-[1350px]">
        <div className="mb-4 grid gap-8 lg:mb-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <SectionHeading className="max-w-3xl">
              {aboutUsValues.heading}
              <span className="italic text-[var(--primary)]">
                {" "}
                {aboutUsValues.highlightedHeading}
              </span>
            </SectionHeading>
          </div>
        </div>

        <div>
          {aboutUsValues.values.map((item, index) => {
            const Icon = valueIcons[index] ?? Heart;

            return (
              <article
                key={item.title}
                className="group grid gap-5 border-b border-[var(--border)] py-9 transition-all duration-500 sm:py-11 lg:grid-cols-[100px_1fr_1.1fr] lg:items-center lg:gap-10"
              >
                {/* Number and Icon */}
                <div className="flex items-center gap-5">
                  <span
                    className={`${cormorant.className} text-3xl text-[var(--foreground)]/35`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--primary)] transition-all duration-500 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-[var(--on-primary)]">
                    <Icon size={19} strokeWidth={1.5} />
                  </div>
                </div>

                <h3
                  className={`${cormorant.className} text-3xl font-medium transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl`}
                >
                  {item.title}
                </h3>

                <div className="flex items-center justify-between gap-5 lg:pl-8">
                  <p className="max-w-lg text-sm leading-7 text-[var(--foreground)]/60">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
