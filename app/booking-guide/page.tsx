import type { Metadata } from "next";

import { BRAND_NAME } from "@/app/lib/brand";
import { absoluteUrl, breadcrumbJsonLd } from "@/app/lib/seo";
import JsonLd from "@/app/components/JsonLd";
import { bookingGuidePageData } from "@/app/data/bookingGuideData";

import GuideHero from "@/app/booking-guide/_components/GuideHero";
import BookingJourney from "@/app/booking-guide/_components/BookingJourney";
import BookingEssentials from "@/app/booking-guide/_components/BookingEssentials";
import GuideFinalCta from "@/app/booking-guide/_components/GuideFinalCta";

const PATH = "/booking-guide";
const canonicalUrl = absoluteUrl(PATH);
const pageTitle = `Hotel Booking Guide | ${BRAND_NAME}`;

const bookingGuideDescription = `Learn how to book your next stay with ${BRAND_NAME}. Explore our simple booking process, choose your dates, review reservation details and prepare for your getaway.`;

const heroImageUrl = absoluteUrl(bookingGuidePageData.hero.image);

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: bookingGuideDescription,

  keywords: [
    "hotel booking guide",
    "how to book a hotel",
    "hotel reservation process",
    "booking accommodation online",
    "hotel booking steps",
    "travel booking guide",
    "room reservation guide",
    "hotel booking information",
  ],

  alternates: {
    canonical: canonicalUrl,
  },

  openGraph: {
    type: "website",
    title: pageTitle,
    description: bookingGuideDescription,
    url: canonicalUrl,
    siteName: BRAND_NAME,
    images: [
      {
        url: heroImageUrl,
        alt: bookingGuidePageData.hero.imageAlt,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: bookingGuideDescription,
    images: [heroImageUrl],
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

const breadcrumbs = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Booking Guide", path: PATH },
]);

/** Booking guide: static sections composed on the server. */
export default function BookingGuidePage() {
  return (
    <main>
      <JsonLd data={breadcrumbs} />

      <GuideHero />
      <BookingJourney />
      <BookingEssentials />
      <GuideFinalCta />
    </main>
  );
}
