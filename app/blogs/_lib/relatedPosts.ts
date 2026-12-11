import { blogPosts, type BlogPost } from "@/app/data/blogPostsData";

const MAX_RELATED = 4;

export const getPostBySlug = (slug: string) =>
  blogPosts.find((post) => post.slug === slug);

/**
 * Up to four other articles: same category first, then the rest in their
 * usual order, so the section is never empty while other posts exist.
 */
export const getRelatedPosts = (post: BlogPost) => {
  const others = blogPosts.filter((item) => item.slug !== post.slug);

  return [
    ...others.filter((item) => item.category === post.category),
    ...others.filter((item) => item.category !== post.category),
  ].slice(0, MAX_RELATED);
};
