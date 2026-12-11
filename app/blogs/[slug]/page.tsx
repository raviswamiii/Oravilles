import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BRAND_NAME } from "@/app/lib/brand";
import { absoluteUrl, breadcrumbJsonLd, truncateAtWord } from "@/app/lib/seo";
import JsonLd from "@/app/components/JsonLd";
import { blogPosts, type BlogPost } from "@/app/data/blogPostsData";
import {
  blogPostPath,
  blogPostingJsonLd,
  toIsoDate,
} from "@/app/blogs/_lib/blogStructuredData";
import { getPostBySlug, getRelatedPosts } from "@/app/blogs/_lib/relatedPosts";

import ArticleHero from "@/app/blogs/[slug]/_components/ArticleHero";
import ArticleBody from "@/app/blogs/[slug]/_components/ArticleBody";
import RelatedStories from "@/app/blogs/[slug]/_components/RelatedStories";
import ArticleClosing from "@/app/blogs/[slug]/_components/ArticleClosing";

export const instant = false;

type BlogPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

/** Meta description: the excerpt, or the opening paragraphs as a fallback. */
const getDescription = (post: BlogPost) =>
  truncateAtWord(
    post.excerpt ||
      post.content.flatMap((section) => section.paragraphs).join(" "),
  );

// Generate static routes for all blog articles
export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

// Generate dynamic SEO metadata for each blog article
export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${post.title} | ${BRAND_NAME}`;
  const description = getDescription(post);
  const imageUrl = post.image ? absoluteUrl(post.image) : undefined;
  const canonicalUrl = absoluteUrl(blogPostPath(post));
  const publishedTime = toIsoDate(post.date);

  return {
    title: { absolute: title },
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      type: "article",
      title,
      description,
      url: canonicalUrl,
      authors: [post.author],
      section: post.category,
      ...(publishedTime && { publishedTime }),
      images: imageUrl ? [{ url: imageUrl, alt: post.title }] : [],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : [],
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
}

/** One journal article: static sections composed on the server. */
export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    ...blogPostingJsonLd(post, getDescription(post)),
  };

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blogs", path: "/blogs" },
    { name: post.title, path: blogPostPath(post) },
  ]);

  return (
    <main>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbs} />

      <ArticleHero post={post} />
      <ArticleBody post={post} />
      <RelatedStories posts={getRelatedPosts(post)} />
      <ArticleClosing />
    </main>
  );
}
