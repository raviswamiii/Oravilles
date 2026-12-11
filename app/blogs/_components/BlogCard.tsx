import Image from "next/image";
import Link from "next/link";
import { MoveUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { blogPageData, type BlogPost } from "@/app/data/blogPostsData";

type BlogCardProps = {
  post: BlogPost;
  /** Position in the current (filtered) list, shown as "Journal No. 01". */
  index: number;
};

/** One article in the journal grid. Stateless. */
export default function BlogCard({ post, index }: BlogCardProps) {
  const href = `/blogs/${post.slug}`;
  const { journalLabel, readMoreText } = blogPageData.latestStories;

  return (
    <article className="group relative min-w-0">
      <Link
        href={href}
        className="relative block h-[210px] overflow-hidden bg-[var(--surface)] sm:h-[300px] lg:h-[370px] rounded-[24px]"
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 bg-[var(--background)]/90 px-3 py-2 text-[9px] font-medium uppercase tracking-[0.15em] text-[var(--foreground)] backdrop-blur-md">
          {post.category}
        </span>
      </Link>

      <div className="pt-5">
        <div className="mb-4 flex items-center gap-3 text-[9px] uppercase tracking-[0.13em] text-[var(--foreground)]/45">
          <span>{post.date}</span>

          <span className="h-1 w-1 rounded-full bg-[var(--primary)]" />

          <span>{post.readTime}</span>
        </div>

        <Link href={href}>
          <h3
            className={`${cormorant.className} text-[clamp(1.6rem,2vw,2.2rem)] font-medium leading-[1.05] transition-colors duration-300 group-hover:text-[var(--primary)]`}
          >
            {post.title}
          </h3>
        </Link>

        <p className="mt-3 line-clamp-2 text-xs leading-6 text-[var(--foreground)]/55 sm:text-sm">
          {post.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
          <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--foreground)]/45">
            {journalLabel} {String(index + 1).padStart(2, "0")}
          </span>

          <Link
            href={href}
            className="group flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--primary)]"
          >
            {readMoreText}
            <MoveUpRight
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              size={14}
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
