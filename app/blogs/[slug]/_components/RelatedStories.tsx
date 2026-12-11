import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import type { BlogPost } from "@/app/data/blogPostsData";
import { detailedBlogPageData } from "@/app/data/blogDetailData";
import RelatedStoryCard from "@/app/blogs/[slug]/_components/RelatedStoryCard";

/**
 * Full-bleed "Keep wandering" band: one wide editor's pick, then the
 * remaining related articles in a grid. Renders nothing without posts.
 */
export default function RelatedStories({ posts }: { posts: BlogPost[] }) {
  const [featured, ...others] = posts;
  if (!featured) return null;

  const { eyebrow, featuredLabel } = detailedBlogPageData.relatedStories;

  return (
    <section className="relative left-1/2 flex w-screen -translate-x-1/2 overflow-hidden bg-[var(--foreground)]/[0.025] px-[3vw] sm:px-[4vw] md:px-[6vw] lg:px-[8vw] xl:px-[10vw] py-10 lg:py-15 ">
      <div className="mx-auto max-w-[1450px]">
        <div className="mb-10 lg:mb-16 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <h2
              className={`${cormorant.className} text-5xl font-medium leading-[0.88] tracking-[-0.045em] sm:text-6xl lg:text-7xl`}
            >
              {eyebrow}
              <span className="italic text-[var(--primary)]">.</span>
            </h2>
          </div>
        </div>

        {/* Featured Story */}
        <Link
          href={`/blogs/${featured.slug}`}
          className="group mb-16 grid grid-cols-1 gap-8 border-y border-[var(--border)] py-8 xl:grid-cols-[1.35fr_0.85fr] xl:items-center xl:gap-12 lg:mb-24 lg:gap-20 lg:py-12"
        >
          <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[16/9] rounded-[24px]">
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              sizes="(max-width: 1280px) 100vw, 60vw"
              className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
            />

            <div className="absolute inset-0 bg-black/5 transition-colors duration-500 group-hover:bg-transparent" />

            <span className="absolute bottom-5 left-5 bg-[var(--background)] px-4 py-2 text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--foreground)]">
              {featuredLabel}
            </span>
          </div>

          <div className="flex flex-col items-start">
            <div className="mb-6 flex flex-wrap items-center gap-3 text-[9px] font-medium uppercase tracking-[0.18em]">
              <span className="text-[var(--primary)]">{featured.category}</span>
              <span className="h-1 w-1 rounded-full bg-[var(--foreground)]/30" />
              <span className="text-[var(--foreground)]/45">{featured.date}</span>
            </div>

            <h3
              className={`${cormorant.className} max-w-xl text-3xl font-medium leading-[1.02] tracking-[-0.025em] transition-colors duration-300 group-hover:text-[var(--primary)] sm:text-4xl lg:text-5xl`}
            >
              {featured.title}
            </h3>

            <p className="mt-5 max-w-md text-xs leading-7 text-[var(--foreground)]/55 sm:text-sm">
              {featured.excerpt}
            </p>

            <div className="mt-8 flex w-full items-center justify-between border-t border-[var(--border)] pt-5">
              <span className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.15em] text-[var(--foreground)]/50">
                <Clock3 size={13} strokeWidth={1.5} />
                {featured.readTime}
              </span>

              <span className="group flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] transition-all duration-300 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-[var(--on-primary)]">
                <ArrowUpRight
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  size={18}
                  strokeWidth={1.4}
                />
              </span>
            </div>
          </div>
        </Link>

        {/* Other Stories */}
        {others.length > 0 && (
          <div>
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3 xl:gap-x-10">
              {others.map((post, index) => (
                <RelatedStoryCard key={post.id} post={post} position={index + 2} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
