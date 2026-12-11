import type { MetadataRoute } from "next";
import { SITE_URL } from "@/app/lib/site";
import { rooms } from "@/app/data/roomsPageData";
import { blogPosts } from "@/app/data/blogPostsData";
import { toIsoDate } from "@/app/blogs/_lib/blogStructuredData";

/** Every public, indexable page. Account and auth pages are left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Homepage
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },

    // Rooms Listing Page
    {
      url: `${SITE_URL}/rooms`,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    // Individual Room Detail Pages
    ...rooms.map((room) => ({
      url: `${SITE_URL}/rooms/${room.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),

    // About Us Page
    {
      url: `${SITE_URL}/about-us`,
      changeFrequency: "monthly",
      priority: 0.7,
    },

    // Contact Us Page
    {
      url: `${SITE_URL}/contact-us`,
      changeFrequency: "monthly",
      priority: 0.7,
    },

    // Blogs Listing Page
    {
      url: `${SITE_URL}/blogs`,
      changeFrequency: "weekly",
      priority: 0.8,
    },

    // Individual Blog Article Pages
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blogs/${post.slug}`,
      lastModified: toIsoDate(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

    // FAQs Page
    {
      url: `${SITE_URL}/faqs`,
      changeFrequency: "monthly",
      priority: 0.7,
    },

    // Booking Guide Page
    {
      url: `${SITE_URL}/booking-guide`,
      changeFrequency: "monthly",
      priority: 0.7,
    },

    // Terms and Conditions Page
    {
      url: `${SITE_URL}/terms-and-conditions`,
      changeFrequency: "yearly",
      priority: 0.5,
    },

    // Privacy Policy Page
    {
      url: `${SITE_URL}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
