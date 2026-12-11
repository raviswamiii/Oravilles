import type { Metadata } from "next";
import { SITE_URL } from "@/app/lib/site";
import { BRAND_NAME } from "@/app/lib/brand";
import { truncateAtWord } from "@/app/lib/seo";
import JsonLd from "@/app/components/JsonLd";
import {
  homeHeroData,
  hotelCollectionData,
  editorialHotelsData,
} from "@/app/data/homePageData";
import HeroSection from "@/app/(home)/_components/HeroSection";
import FeaturedExperiences from "@/app/(home)/_components/FeaturedExperiences";
import StayCollection from "@/app/(home)/_components/StayCollection";
import EditorialShowcase from "@/app/(home)/_components/EditorialShowcase";
import Newsletter from "@/app/(home)/_components/Newsletter";

const pageTitle = `${homeHeroData.title} | ${homeHeroData.tagline}`;

// Tagline + collection blurb. The tagline has no full stop of its own.
const homepageSummary = [
  homeHeroData.tagline,
  hotelCollectionData.collectionDescription,
]
  .filter(Boolean)
  .map((text) => (/[.!?]$/.test(text.trim()) ? text.trim() : `${text.trim()}.`))
  .join(" ");

// Search results show ~160 characters; the structured data keeps it whole
const metaDescription = truncateAtWord(homepageSummary);

const homepageStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND_NAME,
      url: SITE_URL,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: BRAND_NAME,
      url: SITE_URL,
      description: homepageSummary,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en",
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#featured-hotels`,
      numberOfItems: editorialHotelsData.length,
      name: hotelCollectionData.heading,
      description: hotelCollectionData.collectionDescription,
      itemListElement: editorialHotelsData.map((hotel, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Thing",
          name: hotel.name,
          description: hotel.description,
        },
      })),
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  alternates: {
    canonical: "/",
  },

  title: pageTitle,
  description: metaDescription,

  openGraph: {
    type: "website",
    title: pageTitle,
    description: metaDescription,
    images: [
      {
        url: homeHeroData.image.src,
        alt: homeHeroData.imageAlt,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: metaDescription,
    images: [homeHeroData.image.src],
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

/**
 * Home page (`/`). A Server Component that composes the sections; each
 * section keeps its own client island (search, tabs, carousel, form), so
 * only those parts ship JavaScript.
 */
export default function HomePage() {
  return (
    <>
      <JsonLd data={homepageStructuredData} />

      <main>
        <HeroSection />
        <FeaturedExperiences />
        <StayCollection />
        <EditorialShowcase />
        <Newsletter />
      </main>
    </>
  );
}
