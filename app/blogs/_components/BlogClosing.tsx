import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { blogPageData } from "@/app/data/blogPostsData";

/** Closing editorial band with a link to the rooms. Static. */
export default function BlogClosing() {
  const { title, highlight, description, ctaText } = blogPageData.closingSection;

  return (
    <section className="relative overflow-hidden py-10 sm:py-15 lg:py-20">
      <div className="mx-auto grid max-w-[1350px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="text-center lg:col-span-8 lg:text-left">
          <h2
            className={`${cormorant.className} max-w-4xl text-5xl font-medium leading-[0.98] sm:text-6xl lg:text-7xl`}
          >
            {title}
            <span className="block italic text-[var(--primary)]">
              {highlight}
            </span>
          </h2>
        </div>

        <div className="text-center lg:col-span-4 lg:pl-8 lg:text-left">
          <p className="text-sm leading-7 text-[var(--foreground)]/55">
            {description}
          </p>

          <Link
            href="/rooms"
            className="group mt-7 inline-flex items-center justify-center gap-5 border-b border-[var(--primary)]/60 pb-3 text-[10px] font-medium uppercase tracking-[0.18em]"
          >
            {ctaText}
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--primary)]/50 text-[var(--primary)] transition-all duration-300 group-hover:bg-[var(--primary)] group-hover:text-[var(--on-primary)]">
              <ArrowUpRight
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                size={17}
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
