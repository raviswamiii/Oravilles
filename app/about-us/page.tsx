import type { Metadata } from "next";
import { BRAND_NAME } from "@/app/lib/brand";
import { absoluteUrl, breadcrumbJsonLd, truncateAtWord } from "@/app/lib/seo";
import JsonLd from "@/app/components/JsonLd";
import {
  aboutUsHero,
  aboutUsStory,
  aboutUsValues,
} from "@/app/data/aboutUsData";

import AboutHero from "@/app/about-us/_components/AboutHero";
import OurStory from "@/app/about-us/_components/OurStory";
import BrandValues from "@/app/about-us/_components/BrandValues";
import Experiences from "@/app/about-us/_components/Experiences";
import BrandStatement from "@/app/about-us/_components/BrandStatement";
import AboutFinalCta from "@/app/about-us/_components/AboutFinalCta";

// ============================================
// ABOUT PAGE SEO METADATA
// ============================================

const PATH = "/about-us";
const pageUrl = absoluteUrl(PATH);

const aboutDescription = truncateAtWord(
  [
    aboutUsHero.description,
    aboutUsStory.belief.description,
    ...aboutUsValues.values.map((item) => item.description),
  ].join(" "),
);

const heroHighlight = aboutUsHero.stayHighlights[0];
const aboutImageUrl = heroHighlight ? absoluteUrl(heroHighlight.image) : undefined;

export const metadata: Metadata = {
  title: { absolute: `About Us | ${BRAND_NAME} — ${aboutUsHero.heading}` },

  description: aboutDescription,

  alternates: {
    canonical: pageUrl,
  },

  openGraph: {
    type: "website",
    title: `About Us | ${BRAND_NAME}`,
    description: aboutDescription,
    url: pageUrl,
    images: aboutImageUrl
      ? [{ url: aboutImageUrl, alt: heroHighlight.alt }]
      : [],
  },

  twitter: {
    card: "summary_large_image",
    title: `About Us | ${BRAND_NAME}`,
    description: aboutDescription,
    images: aboutImageUrl ? [aboutImageUrl] : [],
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

const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: `About Us | ${BRAND_NAME}`,
  description: aboutDescription,
  url: pageUrl,
  about: { "@type": "Organization", name: BRAND_NAME, url: absoluteUrl("/") },
};

const breadcrumbs = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "About Us", path: PATH },
]);

// ============================================
// ABOUT PAGE
// ============================================

/** About page: static sections composed on the server. */
export default function AboutPage() {
  return (
    <main>
      <JsonLd data={aboutPageJsonLd} />
      <JsonLd data={breadcrumbs} />

      <AboutHero />
      <OurStory />
      <BrandValues />
      <Experiences />
      <BrandStatement />
      <AboutFinalCta />
    </main>
  );
}
