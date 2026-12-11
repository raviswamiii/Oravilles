import { cormorant } from "@/app/lib/fonts";
import { faqsPageContent } from "@/app/data/faqsData";

/** Centered FAQ hero with the page's <h1>. Static. */
export default function FaqHero() {
  return (
    <section className="relative overflow-hidden pt-10 lg:pt-15">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[var(--primary)]/[0.045] blur-3xl" />

      <div className="relative mx-auto max-w-[1350px]">
        <div className="flex flex-col items-center text-center">
          <h1
            className={`${cormorant.className} font-bold lg:font-semibold text-[clamp(3rem,10vw,5.5rem)] leading-none`}
          >
            {faqsPageContent.hero.heading}
            <span className="block italic text-[var(--primary)]">
              {faqsPageContent.hero.highlightedHeading}
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}
