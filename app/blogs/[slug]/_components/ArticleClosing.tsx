import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { detailedBlogPageData } from "@/app/data/blogDetailData";

/** Closing band under every article, linking to the rooms. Static. */
export default function ArticleClosing() {
  const { title, highlightedTitle, description, ctaText } =
    detailedBlogPageData.closingSection;

  return (
    <section className="py-10 px-3 sm:px-10 sm:py-15 md:py-20 lg:py-24 lg:px-16">
      <div className="mx-auto max-w-[1450px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            <h2
              className={`${cormorant.className} text-[15vw] font-medium leading-[0.85] tracking-[-0.055em] sm:text-[11vw] lg:text-[90px]`}
            >
              {title}
              <span className="block italic text-[var(--primary)]">
                {highlightedTitle}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-3">
            <p className="max-w-xs text-sm leading-7 text-[var(--foreground)]/55">
              {description}
            </p>

            <Link
              href="/rooms"
              className="group mt-8 inline-flex items-center gap-5 border-b border-[var(--primary)]/50 pb-3 text-[9px] font-medium uppercase tracking-[0.2em] transition-colors hover:text-[var(--primary)]"
            >
              {ctaText}
              <span className="group flex h-10 w-10 items-center justify-center rounded-full border border-[var(--primary)]/50 text-[var(--primary)] transition-all duration-300 group-hover:bg-[var(--primary)] group-hover:text-[var(--on-primary)]">
                <ArrowUpRight
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  size={17}
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
