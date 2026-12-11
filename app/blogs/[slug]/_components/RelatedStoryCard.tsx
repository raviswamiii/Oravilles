import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import type { BlogPost } from "@/app/data/blogPostsData";

type RelatedStoryCardProps = {
  post: BlogPost;
  /** Shown over the image as "02", "03"... (the featured story is 01). */
  position: number;
};

/** A smaller related article card in the "Keep wandering" grid. Static. */
export default function RelatedStoryCard({ post, position }: RelatedStoryCardProps) {
  return (
    <Link href={`/blogs/${post.slug}`} className="group">
      <div className="relative mb-5 aspect-[5/4] overflow-hidden rounded-[24px]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-black/5 transition-colors duration-500 group-hover:bg-transparent" />

        <span
          className={`${cormorant.className} absolute bottom-4 left-5 text-3xl italic text-white`}
        >
          {String(position).padStart(2, "0")}
        </span>

        <span className="group absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--background)] text-[var(--foreground)] group-hover:bg-[var(--primary)] group-hover:text-[var(--on-primary)]">
          <ArrowUpRight
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            size={17}
          />
        </span>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-3 text-[9px] font-medium uppercase tracking-[0.16em]">
        <span className="text-[var(--primary)]">{post.category}</span>
        <span className="h-1 w-1 rounded-full bg-[var(--foreground)]/30" />
        <span className="text-[var(--foreground)]/45">{post.date}</span>
      </div>

      <h3
        className={`${cormorant.className} text-[clamp(1.6rem,2vw,2.2rem)] font-medium leading-[1.05] transition-colors duration-300 group-hover:text-[var(--primary)]`}
      >
        {post.title}
      </h3>

      <p className="mt-3 line-clamp-2 text-xs leading-6 text-[var(--foreground)]/55">
        {post.excerpt}
      </p>

      <div className="mt-5 border-t border-[var(--border)] pt-4">
        <span className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.15em] text-[var(--foreground)]/45">
          <Clock3 size={12} />
          {post.readTime}
        </span>
      </div>
    </Link>
  );
}
