import type { Metadata } from "next";
import { BRAND_NAME } from "@/app/lib/brand";
import { absoluteUrl, breadcrumbJsonLd, truncateAtWord } from "@/app/lib/seo";
import JsonLd from "@/app/components/JsonLd";
import { contactUsPageData } from "@/app/data/contactUsData";

import ContactIntro from "@/app/contact-us/_components/ContactIntro";
import ContactDetails from "@/app/contact-us/_components/ContactDetails";
import EnquiryPanel from "@/app/contact-us/_components/EnquiryPanel";
import ContactClosing from "@/app/contact-us/_components/ContactClosing";
import ContactFaq from "@/app/contact-us/_components/ContactFaq";

// ============================================
// CONTACT PAGE SEO METADATA
// ============================================

const PATH = "/contact-us";
const pageUrl = absoluteUrl(PATH);
const { contactInfo } = contactUsPageData;

const contactDescription = truncateAtWord(
  [
    contactUsPageData.enquirySection.description,
    contactUsPageData.faqSection.description,
    ...contactUsPageData.faqSection.items.map((item) => item.answer),
  ].join(" "),
);

const contactImageUrl = absoluteUrl(contactInfo.image.src);

export const metadata: Metadata = {
  title: { absolute: `Contact Us | ${BRAND_NAME} — Get in Touch` },

  description: contactDescription,

  alternates: {
    canonical: pageUrl,
  },

  openGraph: {
    type: "website",
    title: `Contact Us | ${BRAND_NAME}`,
    description: contactDescription,
    url: pageUrl,
    images: [{ url: contactImageUrl, alt: contactInfo.image.alt }],
  },

  twitter: {
    card: "summary_large_image",
    title: `Contact Us | ${BRAND_NAME}`,
    description: contactDescription,
    images: [contactImageUrl],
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

const telephone = contactInfo.phone.number.replace(/[^\d+]/g, "");

const contactPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact Us | ${BRAND_NAME}`,
  description: contactDescription,
  url: pageUrl,
  mainEntity: {
    "@type": "Organization",
    name: BRAND_NAME,
    url: absoluteUrl("/"),
    email: contactInfo.email.address,
    telephone,
    sameAs: [contactInfo.social.url],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: contactInfo.email.address,
      telephone,
    },
  },
};

const breadcrumbs = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Contact Us", path: PATH },
]);

// ============================================
// CONTACT PAGE
// ============================================

/**
 * Contact page. Everything is static except the enquiry form, which is a
 * client island inside EnquiryPanel.
 */
export default function ContactPage() {
  return (
    <main>
      <JsonLd data={contactPageJsonLd} />
      <JsonLd data={breadcrumbs} />

      <ContactIntro />

      {/* MAIN CONTACT EXPERIENCE */}
      <section className="mx-auto max-w-[1400px] pt-3 lg:pt-5">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <ContactDetails />
          <EnquiryPanel />
        </div>
      </section>

      <ContactClosing />
      <ContactFaq />
    </main>
  );
}
