// Terms and Conditions content displayed on the website.
// Hotel owners can customize section titles and legal wording.

export const termsSections = [
  {
    id: "01", // Unique section identifier used for navigation.
    title: "Acceptance of Terms",
    paragraphs: [
      "By accessing or using this website, you agree to be bound by these Terms and Conditions and all applicable laws and regulations. These terms apply to every visitor, registered user and individual making a reservation through our platform.",
      "If you do not agree with any part of these terms, please refrain from using our website or booking services.",
    ],
  },
  {
    id: "02",
    title: "About Our Services",
    paragraphs: [
      "Our platform allows guests to discover accommodation, explore destinations and make reservations. We bring together property information and booking services to make planning your next stay easier.",
      "Unless explicitly stated otherwise, we operate as a booking platform connecting guests with independent accommodation providers. The property provider remains responsible for the actual accommodation and the services delivered during your stay.",
    ],
  },
  {
    id: "03",
    title: "User Accounts",
    paragraphs: [
      "Certain features may require you to create an account. You agree to provide accurate and complete information when registering and to keep your account details up to date.",
      "You are responsible for maintaining the confidentiality of your login credentials and all activities carried out through your account. Please contact us immediately if you believe your account has been accessed without permission.",
    ],
  },
  {
    id: "04",
    title: "Reservations & Confirmation",
    paragraphs: [
      "When making a reservation, you must provide correct guest information, travel dates, occupancy details and any other information requested during the booking process.",
      "A reservation is confirmed only after you receive an official booking confirmation from our platform or an authorised provider. A booking request or payment attempt does not automatically guarantee availability.",
      "Please carefully review your reservation details before completing your booking. Special requests are subject to availability and property approval.",
    ],
  },
  {
    id: "05",
    title: "Pricing & Payments",
    paragraphs: [
      "All prices are displayed in the currency indicated on the website. Rates may vary based on travel dates, property availability, occupancy, seasonal demand and other applicable factors.",
      "The final payable amount, including any disclosed taxes or additional charges, will be presented during checkout. By completing a booking, you authorise the applicable payment provider to process the amount due.",
      "Payment processing may be subject to the separate terms and conditions of the payment service provider.",
    ],
  },
  {
    id: "06",
    title: "Cancellations & Refunds",
    paragraphs: [
      "Cancellation and refund conditions vary depending on the property, reservation type and selected rate. The policy presented during the booking process forms part of your reservation agreement.",
      "Some reservations may be non-refundable or subject to cancellation charges. Where a refund is approved, the time required for processing may depend on your payment provider.",
      "Please read our Booking & Cancellation Policy before confirming your reservation.",
    ],
  },
  {
    id: "07",
    title: "Guest Conduct",
    paragraphs: [
      "Guests must respect property rules, occupancy limits, check-in and check-out instructions and all applicable safety requirements.",
      "You must not engage in unlawful activity, cause damage, disturb other guests or misuse any property facilities. Any charges resulting from damage or violations may be your responsibility under the applicable booking terms.",
    ],
  },
  {
    id: "08",
    title: "Property Information",
    paragraphs: [
      "We make reasonable efforts to display accurate property descriptions, photographs, amenities, availability and pricing. Much of this information is supplied by the respective accommodation providers.",
      "Actual property conditions and services may occasionally differ due to maintenance, seasonal changes or circumstances beyond our control. Please contact us if you need clarification about a particular facility before booking.",
    ],
  },
  {
    id: "09",
    title: "Acceptable Website Use",
    paragraphs: [
      "You agree to use our website lawfully and responsibly. You must not attempt unauthorised access, interfere with website operations, distribute malicious software, submit fraudulent information or misuse another user's account.",
      "We reserve the right to restrict or suspend access where we reasonably believe that these terms have been violated.",
    ],
  },
  {
    id: "10",
    title: "Intellectual Property",
    paragraphs: [
      "All website content, including branding, logos, designs, text, graphics, software and original materials, is owned by or licensed to us unless otherwise stated.",
      "You may use the website for personal and lawful purposes. Copying, modifying, reproducing or commercially exploiting our content without written permission is prohibited.",
    ],
  },
  {
    id: "11",
    title: "Third-Party Services",
    paragraphs: [
      "Our website may include links to external websites, payment gateways or third-party services. These services operate independently and may have their own terms and privacy practices.",
      "We are not responsible for the content, security, availability or practices of third-party websites and services.",
    ],
  },
  {
    id: "12",
    title: "Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, we shall not be liable for indirect or consequential losses arising from the use of our platform or services independently provided by third-party property operators.",
      "Nothing in these terms excludes or limits any liability that cannot legally be excluded under applicable law.",
    ],
  },
  {
    id: "13",
    title: "Privacy & Data Protection",
    paragraphs: [
      "We collect and process personal information as necessary to provide our services, manage reservations, communicate with users and meet legal obligations.",
      "Our Privacy Policy explains what information we collect, how we use it and the choices available to you regarding your personal data.",
    ],
  },
  {
    id: "14",
    title: "Changes to These Terms",
    paragraphs: [
      "We may revise these Terms and Conditions periodically to reflect changes in our services, business operations or legal obligations.",
      "The updated version will be published on this page with a revised effective date. Your continued use of the platform after changes take effect will constitute acceptance where permitted by law.",
    ],
  },
  {
    id: "15",
    title: "Governing Law",
    paragraphs: [
      "These terms shall be governed by the laws of [Applicable Jurisdiction], subject to mandatory consumer protection provisions that may apply.",
      "Any disputes arising in connection with these terms shall be subject to the jurisdiction of the competent courts or dispute resolution authorities in the applicable jurisdiction.",
    ],
  },
];

// Legal document and business contact information.
// Replace the placeholder values with the hotel's actual details.
export const termsDocumentInfo = {
  effectiveDate: "25 November 2026", // Date these terms become effective (matches the Privacy Policy).
  version: "1.0", // Current version of the legal document.
  businessName: "[Legal Business Name]", // Official registered business name.
  email: "[Business Email Address]", // Business contact email for legal queries.
  registeredAddress: "[Registered Business Address]", // Official registered business address.
};

// Page copy around the legal sections (hero, contents, contact, links).
export const termsPageContent = {
  hero: {
    title: "The",
    highlightedTitle: "fine print.",
    description:
      "A little clarity goes a long way. These terms explain how our platform works, what you can expect when booking, and the responsibilities that help make every stay a better experience.",
    ctaText: "Explore the terms",
  },

  documentCard: {
    title: ["Terms &", "Conditions"],
    description:
      "The guidelines and conditions governing the use of our platform and booking services.",
    effectiveDateLabel: "Effective date",
    versionLabel: "Version",
  },

  contents: {
    heading: "Terms & Conditions",
    sectionsLabel: "sections",
    readCarefully: "Please read carefully",
    tocLabel: "In this document",
    help: {
      title: "Need more information?",
      description: "Our team can help clarify any part of these terms.",
      linkText: "Contact our team",
    },
  },

  contactCard: {
    heading: "Questions about our terms?",
    description:
      "For questions or concerns regarding these terms, reach out to us using the contact information below.",
    businessNameLabel: "Business name",
    emailLabel: "Email address",
    addressLabel: "Registered address",
    ctaText: "Get in touch",
  },

  related: {
    heading: "Other important details.",
    description: "A few more things worth knowing before you plan your stay.",
    links: [
      {
        title: "Privacy Policy",
        description: "How we handle your information.",
        href: "/privacy-policy",
      },
      {
        title: "Booking Guide",
        description: "Our terms, user responsibilities and service guidelines.",
        href: "/booking-guide",
      },
    ],
  },
};
