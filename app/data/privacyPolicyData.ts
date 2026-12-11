import { Eye, LockKeyhole, UserRound } from "lucide-react";

export const privacyPolicyBusiness = {
  legalName: "Your Legal Business Name",
  effectiveDate: "25 November 2026",
  effectiveDateLabel: "Effective date",
};

// HERO CONTENT
export const privacyHero = {
  image: {
    src: "/PrivacyPolicyPageImages/PrivacyPolicyHero.jpg",
    alt: "Quiet architectural space surrounded by natural light",
  },
  eyebrow: "Privacy & protection",
  heading: ["Privacy is", "personal."],
  description:
    "We believe trust is built through transparency. Discover how we handle your information and the choices that remain yours.",
  ctaText: "Read our privacy policy",
};

// PRIVACY PRINCIPLES
// Section title for screen readers only (the band shows just the three cards)
export const privacyPrinciplesHeading = "Our privacy principles";

export const privacyPrinciples = [
  {
    icon: Eye,
    title: "Transparency",
    text: "Understand what information we collect and why.",
  },
  {
    icon: LockKeyhole,
    title: "Responsibility",
    text: "We take reasonable steps to protect the information entrusted to us.",
  },
  {
    icon: UserRound,
    title: "Your control",
    text: "Understand the rights and choices available to you.",
  },
];

// POLICY INTRODUCTION
export const privacyPolicyIntroduction = {
  heading: ["What you should", "know."],
};

// PRIVACY POLICY SECTIONS
export const privacySections = [
  {
    id: "information",
    title: "The information we collect",
    description:
      "Every journey begins with a little information. When you interact with our platform, we collect details that help us provide a smooth and reliable experience.",
    items: [
      {
        title: "Personal details",
        text: "Your name, email address, phone number, account information, and details you choose to share with us.",
      },
      {
        title: "Reservation details",
        text: "Booking dates, guest information, accommodation preferences, special requests, and reservation history.",
      },
      {
        title: "Payment information",
        text: "Transaction details required to process payments. Sensitive payment information may be handled by our payment partners.",
      },
      {
        title: "Technical information",
        text: "Your IP address, device type, browser, operating system, pages visited, and general website activity.",
      },
    ],
  },
  {
    id: "purpose",
    title: "Why we use your information",
    description:
      "Your information helps us bring the different parts of your experience together, from the first enquiry to the details of your reservation.",
    items: [
      {
        title: "Reservations",
        text: "To process bookings, coordinate with accommodation providers, and send confirmations or updates.",
      },
      {
        title: "Account management",
        text: "To create your account, maintain your preferences, and provide access to our services.",
      },
      {
        title: "Customer support",
        text: "To answer questions, resolve concerns, and assist with booking-related requests.",
      },
      {
        title: "Service improvements",
        text: "To understand how our website is used, improve functionality, and develop better experiences.",
      },
      {
        title: "Safety and compliance",
        text: "To detect fraud, prevent misuse, protect our platform, and meet applicable legal obligations.",
      },
    ],
  },
  {
    id: "sharing",
    title: "When information is shared",
    description:
      "We share information only where it is reasonably necessary to provide our services, fulfil your requests, or meet our legal responsibilities.",
    items: [
      {
        title: "Accommodation providers",
        text: "Relevant guest and booking details may be shared with the property responsible for your reservation.",
      },
      {
        title: "Service partners",
        text: "Trusted providers may process information for payment services, website hosting, analytics, communications, and technical support.",
      },
      {
        title: "Legal requirements",
        text: "Information may be disclosed when required by law or when necessary to protect our rights and the safety of others.",
      },
      {
        title: "Business transfers",
        text: "Information may form part of a merger, acquisition, or business transfer, subject to applicable legal requirements.",
      },
    ],
  },
  {
    id: "cookies",
    title: "Cookies & website preferences",
    description:
      "Small technologies help our website remember certain preferences and understand how visitors interact with our pages.",
    items: [
      {
        title: "Essential cookies",
        text: "Support important website functions, account sessions, and basic security.",
      },
      {
        title: "Preference cookies",
        text: "Remember settings and choices to make future visits more convenient.",
      },
      {
        title: "Analytics cookies",
        text: "Help us understand website performance and improve our services.",
      },
    ],
    note: "You can manage cookies through your browser settings. Where required, we will provide choices for non-essential cookies. Disabling certain cookies may affect website functionality.",
  },
  {
    id: "security",
    title: "Keeping your information safe",
    description:
      "We take the security of personal information seriously and use reasonable technical and organisational measures designed to protect it.",
    items: [
      {
        title: "Protection measures",
        text: "We aim to prevent unauthorised access, alteration, disclosure, loss, or misuse of personal information.",
      },
      {
        title: "Limited access",
        text: "Information should only be accessible to authorised individuals and service providers who need it for legitimate purposes.",
      },
      {
        title: "Your part",
        text: "Please keep your login credentials confidential and contact us if you believe your account has been accessed without permission.",
      },
    ],
    note: "No online service or electronic storage system can be guaranteed to be completely secure.",
  },
  {
    id: "retention",
    title: "How long we keep information",
    description:
      "We retain personal information only for as long as reasonably necessary for the purposes explained in this policy.",
    items: [
      {
        title: "Active accounts",
        text: "Information may be retained while your account remains active.",
      },
      {
        title: "Booking records",
        text: "Certain transaction and reservation records may need to be retained for accounting, dispute resolution, or legal purposes.",
      },
      {
        title: "Deletion",
        text: "When information is no longer needed, we take reasonable steps to delete or anonymise it, subject to applicable retention requirements.",
      },
    ],
  },
  {
    id: "rights",
    title: "Your information, your rights",
    description:
      "Depending on your location and applicable data protection laws, you may have choices and rights concerning the personal information we hold.",
    items: [
      {
        title: "Access",
        text: "Request access to personal information we hold about you.",
      },
      {
        title: "Correction",
        text: "Ask us to correct inaccurate or incomplete information.",
      },
      {
        title: "Deletion",
        text: "Request deletion of personal information where applicable law allows.",
      },
      {
        title: "Objection",
        text: "Object to or request restrictions on certain processing activities where legally available.",
      },
      {
        title: "Consent",
        text: "Withdraw consent where processing is based on your consent.",
      },
      {
        title: "Marketing",
        text: "Opt out of promotional communications at any time.",
      },
    ],
    note: "Contact us to exercise an applicable privacy right. We may need to verify your identity before responding.",
  },
  {
    id: "third-party",
    title: "External websites & services",
    description:
      "Our website may contain links to third-party websites, payment providers, or other external services.",
    items: [
      {
        title: "Independent policies",
        text: "Third parties may collect and process information under their own privacy policies.",
      },
      {
        title: "External links",
        text: "We are not responsible for the content, security, or privacy practices of websites we do not operate.",
      },
      {
        title: "Your choice",
        text: "We recommend reviewing the relevant privacy policy before sharing information with an external service.",
      },
    ],
  },
  {
    id: "international",
    title: "International information transfers",
    description:
      "Depending on where our systems and service providers operate, your information may be processed or stored in countries outside your own.",
    items: [
      {
        title: "Cross-border processing",
        text: "Information may be transferred where necessary to provide our services.",
      },
      {
        title: "Safeguards",
        text: "Where required by law, we will take appropriate measures to protect personal information during international transfers.",
      },
    ],
  },
  {
    id: "children",
    title: "Children's privacy",
    description:
      "Our platform is not intended for children to use independently where parental or guardian consent is required by applicable law.",
    items: [
      {
        title: "Information about children",
        text: "We do not knowingly collect personal information from children in circumstances where such collection is prohibited by law.",
      },
      {
        title: "Concerns",
        text: "If you believe a child has provided personal information improperly, please contact us so we can review the situation.",
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    description:
      "Our services and legal responsibilities may evolve. We may therefore update this policy from time to time.",
    items: [
      {
        title: "Updated policy",
        text: "Changes will be published on this page with a revised effective date.",
      },
      {
        title: "Staying informed",
        text: "We encourage you to revisit this page periodically to understand our current privacy practices.",
      },
    ],
  },
];

// CONTACT SECTION
export const privacyContact = {
  heading: ["Questions about", "your privacy?"],
  description:
    "If you have a question, concern, or request about your personal information, our team is available to help.",
  ctaText: "Get in touch",
};

// OTHER PAGE CONTENT
export const privacyRelatedHeading = "Other policies";

export const privacyRelatedLinks = [
  {
    title: "Terms & Conditions",
    description: "The terms governing your use of our platform.",
    href: "/terms-and-conditions",
  },
  {
    title: "Booking Guide",
    description: "Reservation, cancellation and refund guidelines.",
    href: "/booking-guide",
  },
];
