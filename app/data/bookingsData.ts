import { BRAND_NAME } from "@/app/lib/brand";

export const bookingsSeo = {
  title: `My Bookings | ${BRAND_NAME}`,
  description: "See and manage your booking requests.",
  signInMessage: "Please sign in to see your bookings.",
};

export const bookingsPageContent = {
  loading: "Loading your bookings...",

  intro: {
    title: "My Bookings",
    bookingUnit: ["booking", "bookings"],
  },

  emptyState: {
    heading: "Your next stay starts here.",
    description: "Booking requests you send from your cart will appear here.",
    cta: "Explore rooms",
  },

  card: {
    reference: "Booking reference",
    requestedOn: "Requested on",
    cancelledOn: "Cancelled on",
    statusCancelled: "Cancelled",
    statusPending: "Awaiting confirmation",
    total: "Estimated total",
  },

  cancel: {
    button: "Cancel booking",
    groupLabel: "Confirm cancellation",
    question: "Cancel this booking?",
    confirm: "Yes, cancel",
    keep: "Keep booking",
    closed: "Check-in date has passed, so this booking can no longer be cancelled.",
  },

  footnote:
    "Our team confirms availability and pricing for every request by email. Bookings are saved in this browser.",
} as const;
