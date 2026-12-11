import { BRAND_NAME } from "@/app/lib/brand";
import { absoluteUrl } from "@/app/lib/seo";
import type { BlogPost } from "@/app/data/blogPostsData";

const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

/**
 * "November 08, 2026" → "2026-11-08". Parsed by hand (no `Date`) so the
 * result never depends on the server's time zone. Returns undefined for
 * anything it does not recognise.
 */
export const toIsoDate = (displayDate: string) => {
  const match = displayDate.trim().match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (!match) return undefined;

  const [, monthName, day, year] = match;
  const month = MONTHS.indexOf(monthName.toLowerCase());
  if (month === -1) return undefined;

  return `${year}-${String(month + 1).padStart(2, "0")}-${day.padStart(2, "0")}`;
};

export const blogPostPath = (post: BlogPost) => `/blogs/${post.slug}`;

/** The site as the publisher of every article. */
export const publisherJsonLd = {
  "@type": "Organization",
  name: BRAND_NAME,
  url: absoluteUrl("/"),
};

/** schema.org BlogPosting for one article (without @context). */
export const blogPostingJsonLd = (post: BlogPost, description = post.excerpt) => {
  const url = absoluteUrl(blogPostPath(post));
  const datePublished = toIsoDate(post.date);

  return {
    "@type": "BlogPosting",
    headline: post.title,
    description,
    image: absoluteUrl(post.image),
    ...(datePublished && { datePublished, dateModified: datePublished }),
    articleSection: post.category,
    author: { "@type": "Organization", name: post.author },
    publisher: publisherJsonLd,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
  };
};
