// =====================================================
// FAQ QUESTIONS & ANSWERS
// =====================================================

export const faqsPageData = [
  // -----------------------------------------------------
  // SECTION 1: RESERVATIONS
  // -----------------------------------------------------
  {
    id: 1,
    category: "Reservations",
    question: "How can I book a stay?",
    answer:
      "Booking your next escape is simple. Start by choosing your preferred destination, selecting your check-in and check-out dates, and specifying the number of guests and rooms. Explore the available stays and choose the one that best suits your travel plans. You can then follow the booking process to complete your reservation.",
  },
  {
    id: 2,
    category: "Reservations",
    question: "Can I book a stay for someone else?",
    answer:
      "Yes, you can make a reservation on behalf of another guest. Make sure the booking details and guest information are entered accurately. We recommend sharing the reservation confirmation with the person who will be staying.",
  },
  {
    id: 3,
    category: "Reservations",
    question: "How do I know if my reservation is confirmed?",
    answer:
      "After completing your reservation, check for a booking confirmation with your reservation details. If you have not received a confirmation or are unsure about your booking status, please contact our support team with the details you submitted.",
  },
  {
    id: 4,
    category: "Reservations",
    question: "Can I book multiple rooms at once?",
    answer:
      "You can specify the number of rooms you need while searching for a stay. Availability may vary depending on the property and your selected dates. For larger group bookings or special arrangements, please contact us for assistance.",
  },
  {
    id: 5,
    category: "Reservations",
    question: "Can I make a reservation without choosing my dates?",
    answer:
      "Availability and booking options depend on your selected travel dates. We recommend choosing your intended check-in and check-out dates so you can explore suitable stays for your trip.",
  },

  // -----------------------------------------------------
  // SECTION 2: YOUR STAY
  // -----------------------------------------------------
  {
    id: 6,
    category: "Your Stay",
    question: "What is included in my stay?",
    answer:
      "Inclusions vary from one property to another. Each stay may offer different amenities, facilities, dining options, and experiences. Please review the individual property details before completing your reservation to understand exactly what is included.",
  },
  {
    id: 7,
    category: "Your Stay",
    question: "Can I request an early check-in or late check-out?",
    answer:
      "Early check-in and late check-out requests depend on the property's availability and policies. You can contact the property or our support team before your arrival to discuss your requirements. Such requests may be subject to additional charges.",
  },
  {
    id: 8,
    category: "Your Stay",
    question: "Are children allowed at the properties?",
    answer:
      "Child accommodation policies can differ between properties. Please check the property information and occupancy details before making a reservation. If you have specific requirements, our team can help you clarify them.",
  },
  {
    id: 9,
    category: "Your Stay",
    question: "Can I request special arrangements for my stay?",
    answer:
      "Absolutely. If you are celebrating a special occasion or have particular preferences, you can contact us with your request. We will help you understand the available options, although special arrangements are subject to property availability.",
  },

  // -----------------------------------------------------
  // SECTION 3: PAYMENTS
  // -----------------------------------------------------
  {
    id: 10,
    category: "Payments",
    question: "What payment methods can I use?",
    answer:
      "Available payment methods are displayed during the booking process. The options may vary depending on the booking and the property. Please review the payment information before confirming your reservation.",
  },
  {
    id: 11,
    category: "Payments",
    question: "Is my payment information secure?",
    answer:
      "We take the security of your booking information seriously. Please complete payments only through the official booking process and avoid sharing sensitive payment details through unofficial channels.",
  },
  {
    id: 12,
    category: "Payments",
    question: "Will I receive a payment confirmation?",
    answer:
      "Once your payment has been successfully processed, check your booking confirmation and payment details. If an amount has been deducted but your booking is not confirmed, please contact our support team with your transaction details.",
  },

  // -----------------------------------------------------
  // SECTION 4: CHANGES & SUPPORT
  // -----------------------------------------------------
  {
    id: 13,
    category: "Changes & Support",
    question: "Can I modify my reservation after booking?",
    answer:
      "Modification options depend on the property's booking conditions and the availability of your requested dates. Please contact our support team with your reservation details to discuss possible changes.",
  },
  {
    id: 14,
    category: "Changes & Support",
    question: "What is your cancellation policy?",
    answer:
      "Cancellation terms can vary depending on the property and the reservation you have made. Please review the cancellation conditions shown during booking and visit our Cancellation Policy page for further information.",
  },
  {
    id: 15,
    category: "Changes & Support",
    question: "How long does a refund take?",
    answer:
      "Refund eligibility and processing timelines depend on the cancellation conditions, payment method, and applicable payment provider. For information about a particular reservation, please contact our support team.",
  },
  {
    id: 16,
    category: "Changes & Support",
    question: "How can I contact your support team?",
    answer:
      "You can reach out to us through our Contact page. Share your booking reference, registered contact details, and a brief explanation of your query so our team can assist you more effectively.",
  },
];

// =====================================================
// FAQ CATEGORIES
// Filter tabs, in display order. The first one shows every question.
// =====================================================

export const faqCategories = [
  "All Questions",
  "Reservations",
  "Your Stay",
  "Payments",
  "Changes & Support",
];

export const ALL_FAQ_CATEGORY = faqCategories[0];

// =====================================================
// FAQ PAGE CONTENT
// Hotel-specific headings, descriptions, and paragraphs
// =====================================================

export const faqsPageContent = {
  // -----------------------------------------------------
  // SECTION 1: HERO
  // -----------------------------------------------------
  hero: {
    heading: "A few things,",
    highlightedHeading: "made clear.",
  },

  // -----------------------------------------------------
  // SECTION 2: FAQ LIST / HELP DESK
  // -----------------------------------------------------
  faqSection: {
    eyebrow: "THE HELP DESK",
    heading: "How can we help?",
    description:
      "Browse through our frequently asked questions or search for something specific.",
    countSuffix: "QUESTIONS",
    resultsSuffix: "RESULTS",
    allQuestionsTitle: "ALL FREQUENTLY ASKED QUESTIONS",
    searchPlaceholder: "Search your questions...",
    searchLabel: "Search frequently asked questions",
    clearSearchLabel: "Clear search",

    emptyState: {
      title: "Nothing found just yet.",
      description:
        "We couldn't find any questions matching your search. Try another keyword or explore a different category.",
      resetText: "Clear filters",
    },
  },

  // -----------------------------------------------------
  // SECTION 3: CONTACT / SUPPORT CARD
  // -----------------------------------------------------
  contactCard: {
    eyebrow: "STILL CURIOUS?",
    heading: "We're happy",
    highlightedHeading: "to help.",
    description:
      "Sometimes you just need a little more information. Our team is here to help make planning your next stay simple and enjoyable.",
    ctaText: "Get in touch",
  },

  // -----------------------------------------------------
  // SECTION 4: QUICK INFORMATION
  // -----------------------------------------------------
  quickInformation: {
    heading: "QUICK INFORMATION",
    links: [
      { label: "Booking guide", href: "/booking-guide" },
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },

  // -----------------------------------------------------
  // SECTION 5: BOTTOM CALL TO ACTION
  // -----------------------------------------------------
  bottomCTA: {
    eyebrow: "WE'RE JUST A MESSAGE AWAY",
    heading: "Your next question",
    highlightedHeading: "starts a conversation.",
    description:
      "Whether you're planning a getaway or need help with an existing reservation, we're always happy to hear from you.",
    ctaText: "Contact our team",
  },

  // -----------------------------------------------------
  // SECTION 6: BOTTOM NOTE
  // -----------------------------------------------------
  bottomNote:
    "Still have a question? Our team would be delighted to help you find the information you need.",
};
