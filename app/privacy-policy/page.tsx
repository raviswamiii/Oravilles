import type { Metadata } from "next";

import { BRAND_NAME } from "@/app/lib/brand";
import { absoluteUrl, breadcrumbJsonLd } from "@/app/lib/seo";
import JsonLd from "@/app/components/JsonLd";

import PrivacyHero from "@/app/privacy-policy/_components/PrivacyHero";
import PrivacyPrinciples from "@/app/privacy-policy/_components/PrivacyPrinciples";
import PolicySections from "@/app/privacy-policy/_components/PolicySections";
import PrivacyContact from "@/app/privacy-policy/_components/PrivacyContact";
import RelatedPolicies from "@/app/privacy-policy/_components/RelatedPolicies";

const PATH = "/privacy-policy";
const canonicalUrl = absoluteUrl(PATH);
const pageTitle = `Privacy Policy | ${BRAND_NAME}`;

const privacyDescription = `Read the ${BRAND_NAME} Privacy Policy to understand how we collect, use, store and protect personal information, manage cookies, and respect your privacy choices.`;

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: privacyDescription,

  keywords: [
    `${BRAND_NAME} privacy policy`,
    "hotel booking privacy policy",
    "hotel guest data protection",
    "personal information protection",
    "hotel reservation data privacy",
    "website cookies and privacy",
    "customer data security",
    "guest privacy rights",
  ],

  alternates: {
    canonical: canonicalUrl,
  },

  openGraph: {
    type: "website",
    title: pageTitle,
    description: privacyDescription,
    url: canonicalUrl,
    siteName: BRAND_NAME,
  },

  twitter: {
    card: "summary",
    title: pageTitle,
    description: privacyDescription,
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
  { name: "Privacy Policy", path: PATH },
]);

/** Privacy policy: static sections composed on the server. */
export default function PrivacyPolicyPage() {
  return (
    <main>
      <JsonLd data={breadcrumbs} />

      <PrivacyHero />
      <PrivacyPrinciples />
      <PolicySections />
      <PrivacyContact />
      <RelatedPolicies />
    </main>
  );
}
