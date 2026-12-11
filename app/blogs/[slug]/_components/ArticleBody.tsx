import { cormorant } from "@/app/lib/fonts";
import type { BlogPost } from "@/app/data/blogPostsData";
import { detailedBlogPageData } from "@/app/data/blogDetailData";
import SectionHeading from "@/app/components/ui/SectionHeading";

/** The numbered article sections followed by the pull quote. Static. */
export default function ArticleBody({ post }: { post: BlogPost }) {
  return (
    <section>
      <div className="mx-auto max-w-[1200px]">
        {post.content.map((section, index) => (
          <section
            key={section.heading}
            id={`section-${index + 1}`}
            className="grid grid-cols-1 gap-7 border-b border-[var(--border)] py-10 sm:py-16 lg:grid-cols-12 lg:gap-16"
          >
            <div className="lg:col-span-2">
              <span className="text-[11px] font-medium tracking-[0.15em] text-[var(--primary)]">
                0{index + 1}
              </span>

              <span className="ml-4 inline-block h-px w-8 align-middle bg-[var(--border)]" />
            </div>

            <div className="lg:col-span-10">
              <SectionHeading className="mb-2">{section.heading}</SectionHeading>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-8 text-[var(--foreground)]/65 sm:text-[15px] sm:leading-9"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </section>
        ))}

        {post.quote && (
          <div className="mx-auto max-w-[950px] py-24 text-center sm:py-32">
            <span className="text-6xl leading-none text-[var(--primary)]">
              “
            </span>

            <blockquote
              className={`${cormorant.className} mt-5 text-4xl italic leading-[1.2] tracking-[-0.025em] sm:text-6xl`}
            >
              {post.quote}
            </blockquote>

            <div className="mt-10 flex items-center justify-center gap-4">
              <span className="h-px w-8 bg-[var(--primary)]" />
              <span className="text-[9px] uppercase tracking-[0.25em] text-[var(--foreground)]/40">
                {detailedBlogPageData.journalLabel}
              </span>
              <span className="h-px w-8 bg-[var(--primary)]" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
