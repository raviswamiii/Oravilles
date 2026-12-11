/* ==============================
   HERO SECTION
================================ */
export const contactUsPageData = {
  hero: {
    title: "Let's talk",
  },

  /* ==============================
     MAIN CONTACT EXPERIENCE
     LEFT IMAGE AND CONTACT INFORMATION
  ================================ */
  contactInfo: {
    // Contact image and overlay content
    image: {
      src: "/ContactUsPageImages/ContactExperience.jpg",
      alt: "Welcoming luxury hotel entrance and hospitality space",
      eyebrow: "Experience",
      heading: "A little help goes a long way.",
    },

    // Hotel email information
    email: {
      label: "Email",
      address: "hello@example.com",
      description: "For general enquiries",
    },

    // Hotel phone information
    phone: {
      label: "Phone",
      number: "+91 98765 43210",
      description: "Speak with our team",
    },

    // Hotel working days and hours
    workingHours: {
      label: "Working hours",
      days: "Monday – Saturday",
      hours: "10:00 AM – 6:00 PM",
    },

    // Hotel social media information
    social: {
      label: "Follow along",
      platform: "Instagram",
      url: "https://instagram.com/",
      description: "A little inspiration every day",
    },
  },

  /* ==============================
     ENQUIRY FORM INTRODUCTION
     RIGHT FORM PANEL HEADING
  ================================ */
  enquirySection: {
    heading: "Tell us a little",
    highlight: "about it.",
    description:
      "We'd love to know what you're looking for. Share a few details and let's make your next stay special.",
  },

  /* ==============================
     CLOSING SECTION
     BACKGROUND IMAGE AND CONTENT
  ================================ */
  closingSection: {
    image: {
      src: "/ContactUsPageImages/ClosingSection.jpg",
      alt: "Beautiful scenic mountain landscape surrounding a peaceful destination",
    },

    heading: "Your next beautiful",
    highlight: "escape awaits.",

    ctaText: "Explore our stays",
    ctaHref: "/rooms#room-collection",
  },

  /* ==============================
     QUICK QUESTIONS / FAQ SECTION
  ================================ */
  faqSection: {
    heading: "A few things you",
    highlight: "might wonder.",

    description:
      "From planning your stay to finding the right property, here are a few answers to help you get started.",

    footnote: "Still have questions? We'd be happy to help.",

    // Hotel frequently asked questions and answers
    items: [
      {
        question: "How can I make a reservation?",
        answer:
          "You can explore our available stays and make a reservation through our website. If you need assistance, simply send us an enquiry and our team will guide you.",
      },
      {
        question: "Can I ask about a specific property?",
        answer:
          "Absolutely. Share the property name or destination you're interested in through our contact form, and we'll help you with the details.",
      },
      {
        question: "Can I modify or cancel my booking?",
        answer:
          "For changes or cancellation requests, please contact our team with your booking details. The applicable booking terms and conditions will guide the process.",
      },
      {
        question: "How soon can I expect a response?",
        answer:
          "Our team aims to respond to enquiries during working hours, Monday to Saturday, between 10:00 AM and 6:00 PM.",
      },
    ],
  },
};

/* ==============================
   CONTACT FORM
   SUBJECT DROPDOWN OPTIONS
================================ */
export const subjectOptions = [
  "General enquiry",
  "Reservation assistance",
  "Property information",
  "Partnership enquiry",
  "Something else",
];

/* ==============================
   CONTACT FORM
   LABELS, PLACEHOLDERS AND MESSAGES
================================ */
export const contactFormContent = {
  fields: {
    name: { label: "Your name", placeholder: "Enter your name" },
    email: { label: "Email address", placeholder: "Enter your email" },
    subject: {
      label: "What can we help you with?",
      placeholder: "Choose an enquiry type",
      listLabel: "Enquiry type",
    },
    message: {
      label: "Your message",
      placeholder: "Tell us what you have in mind...",
    },
  },

  privacyNote:
    "Your details are safe with us. We'll only use them to respond to your enquiry.",

  submit: "Send enquiry",
  submitting: "Sending...",

  successMessage: "Thank you! Your enquiry has been received successfully.",
  errorMessage: "Something went wrong. Please try again.",

  validation: {
    nameRequired: "Please enter your name.",
    nameTooShort: "Name must be at least 2 characters.",
    emailRequired: "Please enter your email address.",
    emailInvalid: "Please enter a valid email address, e.g. name@example.com.",
    messageRequired: "Please enter your message.",
    messageTooShort: (min: number) =>
      `Message must be at least ${min} characters.`,
  },
};
