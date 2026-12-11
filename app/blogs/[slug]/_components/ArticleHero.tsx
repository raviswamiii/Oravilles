import Image from "next/image";
import { CalendarDays, Clock3 } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import type { BlogPost } from "@/app/data/blogPostsData";
import { detailedBlogPageData } from "@/app/data/blogDetailData";

/**
 * Article opening: the title as the page's <h1>, the full-width cover
 * image (LCP) with the tagline, and the author/date/read-time row. Static.
 */
export default function ArticleHero({ post }: { post: BlogPost }) {
  return (
    // On desktop, title + cover + byline stay on the first screen: the
    // block is capped at the space under the navbar and the cover shrinks
    // to fit however many lines the title takes
    <div className="lg:flex lg:max-h-[var(--below-nav-h)] lg:flex-col">
      <section className="pt-10 lg:shrink-0 lg:pt-12">
        <div className="mx-auto max-w-[1450px]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-10">
              {/* On desktop the size also follows the screen height, so short
                  laptop screens get a 2-line title and a taller cover */}
              <h1
                className={`${cormorant.className} font-bold lg:font-semibold text-[clamp(2.5rem,8vw,5.5rem)] lg:text-[clamp(3rem,min(5vw,9svh),5.5rem)] leading-none`}
              >
                {post.title}
                <span className="text-[var(--primary)]">.</span>
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-5 lg:flex lg:min-h-0 lg:flex-col">
        <div className="mx-auto max-w-[1500px] lg:flex lg:min-h-0 lg:w-full lg:flex-col">
          <div className="relative h-[var(--hero-media-h)] overflow-hidden rounded-4xl lg:min-h-[280px]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 sm:bottom-12 sm:left-12">
              <p
                className={`${cormorant.className} text-4xl italic text-white sm:text-6xl`}
              >
                {detailedBlogPageData.heroTagline}
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-between border-t border-[var(--border)] pt-3 sm:gap-5 lg:shrink-0">
            <p className=" text-xs font-medium">{post.author}</p>

            <div className="flex gap-3 lg:gap-10">
              <span className=" flex items-center gap-2 text-xs">
                <CalendarDays size={13} className="text-[var(--primary)]" />
                {post.date}
              </span>

              <span className=" flex items-center gap-2 text-xs">
                <Clock3 size={13} className="text-[var(--primary)]" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
