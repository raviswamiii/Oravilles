import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import { blogPageData, type BlogPost } from "@/app/data/blogPostsData";
import SectionHeading from "@/app/components/ui/SectionHeading";

/**
 * The large featured article card at the top of the journal: cover image
 * (the page's LCP image), title, excerpt, date and read time. Static.
 */
export default function FeaturedStory({ post }: { post: BlogPost }) {
  const href = `/blogs/${post.slug}`;

  return (
    <article className="grid grid-cols-1 overflow-hidden border border-[var(--border)] xl:grid-cols-12 rounded-[24px]">
      {/* Image */}
      <Link
        href={href}
        className="group relative min-h-[300px] overflow-hidden sm:min-h-[430px] lg:col-span-7 lg:min-h-[var(--hero-featured-h)]"
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 1280px) 100vw, 60vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />

        <span className="absolute bottom-5 left-5 border border-white/40 bg-black/20 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-white backdrop-blur-md">
          {blogPageData.featuredStory.label}
        </span>
      </Link>

      {/* Content */}
      <div className="flex flex-col justify-between bg-[var(--surface)] p-6 sm:p-10 lg:col-span-5 lg:p-12 xl:p-10">
        <div>
          <SectionHeading className="xl:text-[2.5rem]">{post.title}</SectionHeading>

          <p className="mt-6 max-w-md text-sm leading-7 text-[var(--foreground)]/60">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-12 xl:mt-8">
          <div className="mb-6 flex items-center gap-5 border-t border-[var(--border)] pt-5 text-[10px] text-[var(--foreground)]/50">
            <span className="flex items-center gap-2">
              <CalendarDays size={13} />
              {post.date}
            </span>

            <span className="flex items-center gap-2">
              <Clock3 size={13} />
              {post.readTime}
            </span>
          </div>

          <Link
            href={href}
            className="group flex items-center justify-between border-b border-[var(--primary)]/50 pb-3 text-xs font-medium uppercase tracking-[0.15em] transition-colors hover:text-[var(--primary)]"
          >
            {blogPageData.featuredStory.ctaText}
            <span className="group flex h-10 w-10 items-center justify-center rounded-full border border-[var(--primary)]/50 text-[var(--primary)] transition-all duration-300 group-hover:bg-[var(--primary)] group-hover:text-[var(--on-primary)]">
              <ArrowUpRight
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                size={19}
              />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
