import { cormorant } from "@/app/lib/fonts";
import {
  privacyPrinciples,
  privacyPrinciplesHeading,
} from "@/app/data/privacyPolicyData";

/**
 * Full-bleed band with the three privacy principles. Static.
 * The visually hidden h2 keeps the heading outline in order
 * (h1 › h2 › h3) for screen-reader users.
 */
export default function PrivacyPrinciples() {
  return (
    <section
      aria-labelledby="privacy-principles-heading"
      className="relative left-1/2 flex w-screen -translate-x-1/2 bg-[var(--surface)] px-[3vw] sm:px-[4vw] md:px-[6vw] lg:px-[8vw] xl:px-[10vw] py-10 lg:py-20 xl:py-24 2xl:py-28"
    >
      <h2 id="privacy-principles-heading" className="sr-only">
        {privacyPrinciplesHeading}
      </h2>

      <div className="mx-auto grid w-full max-w-[1350px] gap-9 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3 lg:gap-[6vw]">
        {privacyPrinciples.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col items-center">
            {/* Icon grows with the section on large screens */}
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--primary)]/20 lg:h-16 lg:w-16 xl:h-[72px] xl:w-[72px]">
              <Icon
                strokeWidth={1.35}
                className="h-[22px] w-[22px] text-[var(--primary)] lg:h-7 lg:w-7 xl:h-8 xl:w-8"
              />
            </div>

            <h3
              className={`${cormorant.className} mt-6 text-3xl text-center lg:mt-8 lg:text-4xl xl:text-5xl`}
            >
              {title}
            </h3>

            <p className="mt-2 max-w-[280px] text-balance text-center text-xs leading-6 text-[var(--foreground)]/55 lg:mt-4 lg:max-w-[320px] lg:text-sm lg:leading-7 xl:max-w-[360px] xl:text-base xl:leading-8">
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
