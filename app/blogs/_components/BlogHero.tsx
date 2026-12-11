import { cormorant } from "@/app/lib/fonts";
import { blogPageData, blogPosts } from "@/app/data/blogPostsData";
import FeaturedStory from "@/app/blogs/_components/FeaturedStory";

/** Journal intro: the page's <h1> and the featured story. Static. */
export default function BlogHero() {
  const featuredPost = blogPosts[0];

  return (
    <section className="relative pt-10 lg:pt-15">
      <div className="mx-auto max-w-[1350px]">
        <div className="lg:mb-3 flex flex-col items-start justify-between gap-8 pb-5 sm:flex-row sm:items-end">
          {/* From xl the title runs on one line so the featured story
              below still ends on the first screen */}
          <div className="max-w-3xl xl:max-w-none">
            <h1
              className={`${cormorant.className} font-bold lg:font-semibold text-[clamp(3rem,10vw,5.5rem)] leading-none xl:text-[4.5rem]`}
            >
              {blogPageData.hero.title}{" "}
              <span className="block italic text-[var(--primary)] xl:inline">
                {blogPageData.hero.highlight}
              </span>
            </h1>
          </div>
        </div>

        {featuredPost && <FeaturedStory post={featuredPost} />}
      </div>
    </section>
  );
}
