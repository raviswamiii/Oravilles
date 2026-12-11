import { BRAND_NAME } from "@/app/lib/brand";

// ============================================================
// CART PAGE — SEO (the page is noindex; these fill the tab and shares)
// ============================================================

export const cartSeo = {
  title: `Your Cart | ${BRAND_NAME}`,
  description:
    "Review your selected stays, check your booking details, and submit your room booking request with ease.",
  shareDescription:
    "Review your selected stays and booking details before submitting your booking request.",
  signInMessage: "Please sign in to view your cart.",
};

// ============================================================
// SHARED UNITS — [one, many], used with `plural()` from lib/cart
// ============================================================

export const stayUnits = {
  adult: ["adult", "adults"],
  child: ["child", "children"],
  room: ["room", "rooms"],
  night: ["night", "nights"],
  selectedStay: ["selected stay", "selected stays"],
} as const satisfies Record<string, readonly [string, string]>;

// ============================================================
// CART PAGE — COPY
// ============================================================

export const cartPageContent = {
  loading: "Loading your cart...",

  intro: {
    title: "Your Cart",
  },

  emptyState: {
    heading: "Your next escape awaits.",
    description:
      "Explore our collection of rooms and add your preferred stay to your cart.",
    cta: "Explore rooms",
  },

  items: {
    heading: "Selected rooms",
    clear: "Clear cart",
    removeLabel: (roomName: string) => `Remove ${roomName} from cart`,
    checkIn: "Check in",
    checkOut: "Check out",
    guests: "Guests",
    roomsAndNights: "Rooms and nights",
    perRoomNight: "per room / night",
    editStay: "Edit stay",
    continueExploring: "Continue exploring rooms",
  },

  // Why a stay can't be booked as it is
  stayIssues: {
    roomRemoved: "This room is no longer offered. Please remove it.",
    datesPassed: "These dates have passed. Edit the stay or remove it.",
    fullyBooked:
      "This room is now fully booked for these dates. Edit the stay or remove it.",
    fewRoomsLeft: (roomsLeft: number) =>
      `Only ${roomsLeft} ${roomsLeft === 1 ? "room" : "rooms"} of this type ${
        roomsLeft === 1 ? "is" : "are"
      } left for these dates. Edit the stay or remove it.`,
  },

  summary: {
    heading: "Cart summary",
    selectedStays: "Selected stays",
    totalRooms: "Total rooms",
    subtotal: "Estimated subtotal",
    total: "Estimated total",
    taxNote: "Before applicable taxes",
    storageNote:
      "Your selections are saved in this browser. Final availability and pricing will be confirmed by our team.",
  },

  form: {
    legend: "Your contact details",
    eyebrow: "Your details",
    description: "We will use these to confirm your booking.",
    submit: "Book rooms",
    fields: [
      {
        key: "name",
        label: "Full name",
        type: "text",
        autoComplete: "name",
        placeholder: "Enter your full name",
      },
      {
        key: "email",
        label: "Email address",
        type: "email",
        autoComplete: "email",
        placeholder: "you@example.com",
      },
      {
        key: "phone",
        label: "Phone number",
        type: "tel",
        autoComplete: "tel",
        placeholder: "+91 98765 43210",
      },
    ],
    errors: {
      nameRequired: "Please enter your full name.",
      emailRequired: "Please enter your email address.",
      emailInvalid: "Please enter a valid email address.",
      phoneRequired: "Please enter your phone number.",
      phoneInvalid: "Please enter a valid phone number.",
      staysNeedAttention:
        "Some stays need attention before booking. Please edit or remove them.",
      submitFailed: "Unable to submit your booking request. Please try again.",
    },
  },

  success: {
    heading: "Your stay is one step closer.",
    /** Followed by the guest's email address and a full stop. */
    message: (stayCount: number) =>
      `Thank you for choosing us. Your booking request for ${stayCount} selected ${
        stayCount === 1 ? "stay" : "stays"
      } has been submitted successfully. Our team will confirm availability and pricing at`,
    viewBookings: "View my bookings",
    exploreMore: "Explore more rooms",
  },
} as const;

export type GuestFieldKey =
  (typeof cartPageContent.form.fields)[number]["key"];
