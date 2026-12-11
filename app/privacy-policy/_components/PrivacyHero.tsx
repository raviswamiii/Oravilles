import Image from "next/image";
import { ArrowDown, ShieldCheck } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { privacyHero, privacyPolicyBusiness } from "@/app/data/privacyPolicyData";

/**
 * Image hero with the page's <h1>, a jump link to the policy and the
 * legal name / effective date strip. Static Server Component.
 */
export default function PrivacyHero() {
  return (
    <section className="py-10 lg:py-15">
      <div className="relative mx-auto min-h-[480px] max-w-[1600px] overflow-hidden rounded-3xl bg-[var(--editorial-background)] sm:min-h-[560px] sm:rounded-4xl lg:min-h-[var(--hero-privacy-h)]">
        <Image
          src={privacyHero.image.src}
          alt={privacyHero.image.alt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 flex min-h-[480px] flex-col justify-between p-6 text-white sm:min-h-[560px] sm:p-10 lg:min-h-[var(--hero-privacy-h)] lg:p-12">
          <div className="flex items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <ShieldCheck size={17} strokeWidth={1.4} />
              <span className="text-[9px] font-medium uppercase tracking-[0.24em]">
                {privacyHero.eyebrow}
              </span>
            </div>
          </div>

          <div className="max-w-[850px] py-10 sm:py-12 lg:py-6">
            <h1
              className={`${cormorant.className} text-[clamp(3rem,6vw,5.4rem)] font-bold leading-[0.95] lg:font-semibold`}
            >
              {privacyHero.heading[0]}
              <br />
              <span className="italic">{privacyHero.heading[1]}</span>
            </h1>

            <p className="mt-6 max-w-[440px] text-xs leading-7 text-white/75 sm:mt-8 sm:text-sm">
              {privacyHero.description}
            </p>

            <a
              href="#policy"
              className="mt-7 inline-flex items-center gap-4 border-b border-white/50 pb-3 text-[9px] font-semibold uppercase tracking-[0.2em] transition-colors hover:border-white sm:mt-9"
            >
              {privacyHero.ctaText}
              <ArrowDown size={14} />
            </a>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-white/30 pt-5 sm:flex-row sm:items-center sm:gap-4">
            <span className="text-[9px] uppercase tracking-[0.16em] text-white/70">
              {privacyPolicyBusiness.legalName}
            </span>

            <span className="text-[9px] uppercase tracking-[0.16em] text-white/70">
              {privacyPolicyBusiness.effectiveDateLabel} ·{" "}
              {privacyPolicyBusiness.effectiveDate}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
