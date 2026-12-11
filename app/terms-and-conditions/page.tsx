import type { Metadata } from "next";

import { BRAND_NAME } from "@/app/lib/brand";
import { absoluteUrl, breadcrumbJsonLd } from "@/app/lib/seo";
import JsonLd from "@/app/components/JsonLd";

import TermsHero from "@/app/terms-and-conditions/_components/TermsHero";
import TermsContent from "@/app/terms-and-conditions/_components/TermsContent";
import TermsRelatedLinks from "@/app/terms-and-conditions/_components/TermsRelatedLinks";

const PATH = "/terms-and-conditions";
const canonicalUrl = absoluteUrl(PATH);
const pageTitle = `Terms and Conditions | ${BRAND_NAME}`;

// Kept under 160 characters so search results show it in full
const termsDescription = `Read the ${BRAND_NAME} Terms and Conditions covering our booking services, reservations, payments, cancellations and guest responsibilities.`;

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: termsDescription,

  keywords: [
    `${BRAND_NAME} terms and conditions`,
    "hotel booking terms and conditions",
    "hotel reservation terms",
    "accommodation booking conditions",
    "guest booking responsibilities",
    "hotel payment and cancellation terms",
    "booking platform terms of service",
  ],

  alternates: {
    canonical: canonicalUrl,
  },

  openGraph: {
    type: "website",
    title: pageTitle,
    description: termsDescription,
    url: canonicalUrl,
    siteName: BRAND_NAME,
  },

  twitter: {
    card: "summary",
    title: pageTitle,
    description: termsDescription,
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
  { name: "Terms and Conditions", path: PATH },
]);

/** Terms and conditions: static sections composed on the server. */
export default function TermsAndConditionsPage() {
  return (
    <main>
      <JsonLd data={breadcrumbs} />

      <TermsHero />
      <TermsContent />
      <TermsRelatedLinks />
    </main>
  );
}
