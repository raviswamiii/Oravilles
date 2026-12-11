import type { Metadata } from "next";
import { BRAND_NAME } from "@/app/lib/brand";
import { absoluteUrl, breadcrumbJsonLd, truncateAtWord } from "@/app/lib/seo";
import JsonLd from "@/app/components/JsonLd";
import { blogPosts, blogPageData } from "@/app/data/blogPostsData";
import {
  blogPostingJsonLd,
  publisherJsonLd,
} from "@/app/blogs/_lib/blogStructuredData";

import BlogHero from "@/app/blogs/_components/BlogHero";
import JournalCollection from "@/app/blogs/_components/JournalCollection";
import BlogClosing from "@/app/blogs/_components/BlogClosing";

// ============================================
// BLOG PAGE SEO METADATA
// ============================================

const PATH = "/blogs";
const pageUrl = absoluteUrl(PATH);

const blogDescription = truncateAtWord(
  [
    blogPageData.hero.title,
    blogPageData.hero.highlight,
    blogPageData.closingSection.description,
    ...blogPosts.slice(0, 3).map((post) => post.excerpt),
  ].join(" "),
);

const featuredPost = blogPosts.find((post) => post.featured) ?? blogPosts[0];
const blogImageUrl = featuredPost ? absoluteUrl(featuredPost.image) : undefined;

const blogTitle = `Stories Worth Travelling For | ${BRAND_NAME}`;

export const metadata: Metadata = {
  title: { absolute: blogTitle },

  description: blogDescription,

  alternates: {
    canonical: pageUrl,
  },

  openGraph: {
    type: "website",
    title: blogTitle,
    description: blogDescription,
    url: pageUrl,
    images: blogImageUrl
      ? [{ url: blogImageUrl, alt: featuredPost?.title ?? "Travel journal" }]
      : [],
  },

  twitter: {
    card: "summary_large_image",
    title: blogTitle,
    description: blogDescription,
    images: blogImageUrl ? [blogImageUrl] : [],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

// ============================================
// STRUCTURED DATA
// ============================================

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: blogTitle,
  description: blogDescription,
  url: pageUrl,
  publisher: publisherJsonLd,
  blogPost: blogPosts.map((post) => blogPostingJsonLd(post)),
};

const breadcrumbs = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Blogs", path: PATH },
]);

// ============================================
// BLOG PAGE
// ============================================

/**
 * Journal listing. Hero and closing are static; only the filterable
 * collection is a client component.
 */
export default function BlogPage() {
  return (
    <main>
      <JsonLd data={blogJsonLd} />
      <JsonLd data={breadcrumbs} />

      <BlogHero />
      <JournalCollection />
      <BlogClosing />
    </main>
  );
}
