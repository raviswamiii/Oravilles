import type { Metadata } from "next";

import { BRAND_NAME } from "@/app/lib/brand";
import { absoluteUrl, breadcrumbJsonLd } from "@/app/lib/seo";
import JsonLd from "@/app/components/JsonLd";
import { faqsPageData } from "@/app/data/faqsData";

import FaqHero from "@/app/faqs/_components/FaqHero";
import FaqHelpDesk from "@/app/faqs/_components/FaqHelpDesk";
import FaqSidebar from "@/app/faqs/_components/FaqSidebar";
import FaqBottomCta from "@/app/faqs/_components/FaqBottomCta";

// =====================================================
// FAQ PAGE SEO METADATA
// =====================================================

const PATH = "/faqs";
const canonicalUrl = absoluteUrl(PATH);
const pageTitle = `Frequently Asked Questions | ${BRAND_NAME}`;

const faqDescription =
  "Find answers to frequently asked questions about hotel reservations, accommodation, payments, cancellations, booking changes and guest support.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: faqDescription,
  keywords: [
    "hotel booking FAQs",
    "frequently asked questions",
    "hotel reservations",
    "hotel booking help",
    "hotel cancellation policy",
    "hotel payment information",
    "guest accommodation questions",
  ],

  alternates: {
    canonical: canonicalUrl,
  },

  openGraph: {
    type: "website",
    title: pageTitle,
    description: faqDescription,
    url: canonicalUrl,
    siteName: BRAND_NAME,
  },

  twitter: {
    card: "summary",
    title: pageTitle,
    description: faqDescription,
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

// =====================================================
// STRUCTURED DATA
// =====================================================

const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  url: canonicalUrl,
  mainEntity: faqsPageData.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const breadcrumbs = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "FAQs", path: PATH },
]);

// =====================================================
// FAQ PAGE
// =====================================================

/**
 * FAQ page. Hero, sidebar and closing CTA are static; the searchable,
 * filterable accordion is the only client component.
 */
export default function FAQsPage() {
  return (
    <main className="overflow-x-clip">
      <JsonLd data={faqPageJsonLd} />
      <JsonLd data={breadcrumbs} />

      <FaqHero />
      <FaqHelpDesk sidebar={<FaqSidebar />} />
      <FaqBottomCta />
    </main>
  );
}
