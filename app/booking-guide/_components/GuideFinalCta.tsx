import Link from "next/link";
import { ArrowUpRight, CircleHelp } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { bookingGuidePageData } from "@/app/data/bookingGuideData";

/** Closing panel linking to the rooms, with a small "contact us" line. Static. */
export default function GuideFinalCta() {
  const { finalCta } = bookingGuidePageData;

  return (
    <section className="pb-10 lg:pb-15">
      <div className="relative mx-auto max-w-[1450px] overflow-hidden bg-[var(--editorial-background)] px-7 py-20 text-center text-[var(--foreground)] sm:px-12 sm:py-28">
        <div className="absolute -left-20 -top-32 h-80 w-80 rounded-full border border-[var(--foreground)]/[0.08]" />
        <div className="absolute -bottom-48 -right-20 h-[420px] w-[420px] rounded-full border border-[var(--foreground)]/[0.08]" />

        <div className="relative mx-auto max-w-[680px]">
          <h2
            className={`${cormorant.className} text-[clamp(2.5rem,10vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.035em]`}
          >
            <span className="block">{finalCta.title}</span>
            <span className="block italic">{finalCta.highlightedTitle}</span>
          </h2>

          <p className="mx-auto mt-6 max-w-[410px] text-xs leading-7 text-[var(--foreground)]/55 sm:text-sm">
            {finalCta.description}
          </p>

          <Link
            href="/rooms"
            className="group mt-10 inline-flex items-center gap-4 border-b border-[var(--foreground)]/50 pb-3 text-[9px] font-semibold uppercase tracking-[0.2em] hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            {finalCta.ctaText}
            <ArrowUpRight
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              size={15}
            />
          </Link>

          <div className="mt-14 flex items-center justify-center gap-2 text-[var(--foreground)]/40">
            <CircleHelp size={13} />
            <span className="text-[9px] uppercase tracking-[0.15em]">
              {finalCta.helpText}
            </span>
            <Link
              href="/contact-us"
              className="text-[9px] uppercase tracking-[0.15em] text-[var(--foreground)]/80 transition-colors hover:text-[var(--primary)]"
            >
              {finalCta.helpLinkText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
