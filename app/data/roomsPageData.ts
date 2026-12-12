import { getBuiltInRating } from "@/app/data/roomReviewsData";

// ============================================================
// ROOMS PAGE — HERO SECTION
// ============================================================

export const roomsHero = {
  title: "Rooms & Suites",
  image: "/RoomsPageImages/RoomsHero.webp",
  imageAlt: "Luxury boutique hotel suite",
  eyebrow: "A PLACE TO CALL YOUR OWN",
  heading: "Your own kind of",
  highlightedHeading: "beautiful.",
};

// ============================================================
// ROOMS PAGE — ROOM COLLECTION CONTENT
// ============================================================

export const roomsCollectionContent = {
  heading: "Find Your Perfect Stay",
};

// ============================================================
// ROOMS PAGE — ROOM CATEGORIES
// ============================================================

export const roomCategories = [
  "Deluxe Rooms",
  "Premium Rooms",
  "Suites",
  "Luxury Rooms",
];

// ============================================================
// ROOMS PAGE — ROOM DETAILS
// ============================================================

export const rooms = [
  // ================ DELUXE ROOMS ================
  {
    id: 1,
    name: "The Garden Deluxe",
    category: "Deluxe Rooms",
    location: "Italy",
    description: "Plush king bed with soft, peaceful tones.",
    image: "/RoomsPageImages/GardenDeluxe.jpg",
    images: [
      "/RoomsPageImages/GardenDeluxe.jpg",
      "/RoomsPageImages/GalleryHeritage.jpg",
      "/RoomsPageImages/GalleryInterior.jpg",
      "/RoomsPageImages/GalleryBedroom.jpg",
      "/RoomsPageImages/GalleryLuxury.jpg",
    ],
    price: 7500,
    size: "420 sq.ft.",
    guests: 2,
    beds: "King Bed",
    // Each listing is one bookable room (8 rooms across all locations)
    totalRooms: 1,
    tag: "Garden View",
    rating: getBuiltInRating(1),
  },
  {
    id: 2,
    name: "The Heritage Deluxe",
    category: "Deluxe Rooms",
    location: "Japan",
    description: "Elegant furnishings with warm textures.",
    image: "/RoomsPageImages/HeritageDeluxe.jpg",
    images: [
      "/RoomsPageImages/HeritageDeluxe.jpg",
      "/RoomsPageImages/GalleryHeritage.jpg",
      "/RoomsPageImages/GalleryLuxury.jpg",
      "/RoomsPageImages/GalleryBedroom.jpg",
      "/RoomsPageImages/GalleryInterior.jpg",
    ],
    price: 7900,
    size: "430 sq.ft.",
    guests: 4,
    beds: "King Bed",
    totalRooms: 1,
    tag: "Heritage Charm",
    rating: getBuiltInRating(2),
  },

  // ================ PREMIUM ROOMS ================
  {
    id: 3,
    name: "The Premium Retreat",
    category: "Premium Rooms",
    location: "India",
    description: "Spacious bedroom with a luxurious king bed.",
    image: "/RoomsPageImages/PremiumRetreat.webp",
    images: [
      "/RoomsPageImages/PremiumRetreat.webp",
      "/RoomsPageImages/GalleryRetreat.jpg",
      "/RoomsPageImages/GalleryLounge.jpg",
      "/RoomsPageImages/GalleryBedroom.jpg",
      "/RoomsPageImages/GallerySuite.jpg",
    ],
    price: 9500,
    size: "480 sq.ft.",
    guests: 2,
    beds: "King Bed",
    totalRooms: 1,
    tag: "Premium Choice",
    rating: getBuiltInRating(3),
  },
  {
    id: 4,
    name: "The Executive Premium",
    category: "Premium Rooms",
    location: "Australia",
    description: "Elegant king bed with relaxing seating.",
    image: "/RoomsPageImages/ExecutivePremium.webp",
    images: [
      "/RoomsPageImages/ExecutivePremium.webp",
      "/RoomsPageImages/GalleryLounge.jpg",
      "/RoomsPageImages/GallerySuite.jpg",
      "/RoomsPageImages/GalleryLuxury.jpg",
      "/RoomsPageImages/GalleryResidence.jpg",
    ],
    price: 11000,
    size: "540 sq.ft.",
    guests: 4,
    beds: "King Bed",
    totalRooms: 1,
    tag: "Elegant Comfort",
    rating: getBuiltInRating(4),
  },

  // ================ SUITES ================
  {
    id: 5,
    name: "The Heritage Suite",
    category: "Suites",
    location: "Japan",
    description: "Spacious suite with a luxurious king bed.",
    image: "/RoomsPageImages/HeritageSuite.jpg",
    images: [
      "/RoomsPageImages/HeritageSuite.jpg",
      "/RoomsPageImages/GalleryLounge.jpg",
      "/RoomsPageImages/GallerySuite.jpg",
      "/RoomsPageImages/GalleryResidence.jpg",
      "/RoomsPageImages/GalleryLuxury.jpg",
    ],
    price: 12500,
    size: "650 sq.ft.",
    guests: 3,
    beds: "King Bed",
    totalRooms: 1,
    tag: "Most Loved",
    rating: getBuiltInRating(5),
  },
  {
    id: 6,
    name: "The Signature Suite",
    category: "Suites",
    location: "Italy",
    description: "Premium bedding with sophisticated styling.",
    image: "/RoomsPageImages/SignatureSuite.png",
    images: [
      "/RoomsPageImages/SignatureSuite.png",
      "/RoomsPageImages/GalleryRetreat.jpg",
      "/RoomsPageImages/GalleryLounge.jpg",
      "/RoomsPageImages/GallerySuite.jpg",
      "/RoomsPageImages/GalleryResidence.jpg",
    ],
    price: 16500,
    size: "780 sq.ft.",
    guests: 3,
    beds: "King Bed",
    totalRooms: 1,
    tag: "Signature Stay",
    rating: getBuiltInRating(6),
  },

  // ================ LUXURY ROOMS ================
  {
    id: 7,
    name: "The Royal Residence",
    category: "Luxury Rooms",
    location: "Australia",
    description: "Grand bedroom with elegant furnishings.",
    image: "/RoomsPageImages/RoyalResidence.jpg",
    images: [
      "/RoomsPageImages/RoyalResidence.jpg",
      "/RoomsPageImages/GalleryLuxury.jpg",
      "/RoomsPageImages/GallerySuite.jpg",
      "/RoomsPageImages/GalleryResidence.jpg",
      "/RoomsPageImages/GalleryLounge.jpg",
    ],
    price: 15800,
    size: "820 sq.ft.",
    guests: 5,
    beds: "King Bed",
    totalRooms: 1,
    tag: "Exclusive",
    rating: getBuiltInRating(7),
  },
  {
    id: 8,
    name: "The Maharaja Retreat",
    category: "Luxury Rooms",
    location: "India",
    description: "Luxurious bedding with timeless elegance.",
    image: "/RoomsPageImages/MaharajaRetreat.jpg",
    images: [
      "/RoomsPageImages/MaharajaRetreat.jpg",
      "/RoomsPageImages/GalleryLounge.jpg",
      "/RoomsPageImages/GalleryLuxury.jpg",
      "/RoomsPageImages/GallerySuite.jpg",
      "/RoomsPageImages/GalleryResidence.jpg",
    ],
    price: 19500,
    size: "950 sq.ft.",
    guests: 3,
    beds: "King Bed",
    totalRooms: 1,
    tag: "Royal Living",
    rating: getBuiltInRating(8),
  },
];

// ============================================================
// ROOMS PAGE — LOCATIONS
// ============================================================

/** First entry of the location filter; matches every room. */
export const ALL_LOCATIONS = "All Locations";

export const roomLocations = [
  ALL_LOCATIONS,
  "Italy",
  "Japan",
  "Australia",
  "India",
];

// ============================================================
// ROOMS PAGE — GUEST EXPERIENCE CONTENT
// ============================================================

export const guestExperienceContent = {
  eyebrow: "MOMENTS THAT MATTER",
  heading: "Memories made",
  highlightedHeading: "with us.",
  bottomMessage:
    "The finest memories are the ones we create together. We look forward to welcoming you.",
  /** Small caption beside the guest name on the featured story. */
  reviewBadge: "GUEST REVIEW",
};

// ============================================================
// ROOMS PAGE — FILTERS (category tabs, location, price/rating/guests)
// ============================================================

export const roomFilterContent = {
  allCategories: "All Rooms",
  allLocations: ALL_LOCATIONS,

  filtersButton: "Filters",
  /** Accessible name of both the inline (xl) panel and the phone sheet. */
  panelLabel: "Room filters",

  priceHeading: "Price per night",
  minPriceLabel: "Minimum price",
  maxPriceLabel: "Maximum price",
  decreaseMinPrice: "Decrease minimum price",
  increaseMinPrice: "Increase minimum price",
  decreaseMaxPrice: "Decrease maximum price",
  increaseMaxPrice: "Increase maximum price",

  ratingHeading: "Guest rating",
  ratingOptions: [
    { label: "Any", value: 0 },
    { label: "4.0+", value: 4 },
    { label: "4.5+", value: 4.5 },
  ],

  guestsHeading: "Guests",
  minGuestsLabel: "Minimum guests",
  minGuestsHint: "Number of guests staying",
  decreaseGuests: "Decrease guests",
  increaseGuests: "Increase guests",

  // Inline panel (xl and up)
  reset: "Reset filters",
  apply: "Apply",

  // Bottom sheet (below xl)
  sheetTitle: "Refine your stay",
  sheetDescription: "Customize your room preferences.",
  sheetClose: "Close filters",
  sheetReset: "Reset",
  sheetApply: "Apply Filters",

  errors: {
    negativePrice: "Prices can't be negative.",
    invertedRange: "Minimum price can't be higher than maximum price.",
  },
};

// ============================================================
// ROOMS PAGE — ROOM GRID
// ============================================================

export const roomGridContent = {
  /** Accessible name of the link that covers each card. */
  cardLinkLabel: (roomName: string) => `View and book ${roomName}`,
  signInToSave: "Please sign in to save rooms to your wishlist.",
};

export const roomSearchSummaryContent = {
  label: "Your search:",
  anyDestination: "All destinations",
  guests: (count: number) => `${count} ${count === 1 ? "guest" : "guests"}`,
  rooms: (count: number) => `${count} ${count === 1 ? "room" : "rooms"}`,
  change: "Change search",
  clear: "Clear search",
};

export const noRoomsContent = {
  heading: "No Rooms Available",
  /** Shown while the home-page search (destination, dates, guests) applies. */
  searchMessage:
    "We couldn't find rooms matching your search and filters. Try changing your destination, dates or guests, or widening your filters.",
  filterMessage:
    "No rooms match your current filters. Try widening the price range, lowering the rating or guest count, or choosing another location or category.",
  resetLabel: "Reset Filters",
};

// ============================================================
// ROOMS PAGE — GUEST REVIEWS
// ============================================================

export const guestReviews = [
  {
    id: 1,
    featured: true,
    image: "/RoomsPageImages/GuestExperience.jpg",
    alt: "Guests enjoying an elegant dining experience",
    label: "A GUEST STORY",
    review:
      "An evening to remember, surrounded by beautiful details and wonderful hospitality.",
    guest: "A Happy Guest",
    rating: 5,
  },
  {
    id: 2,
    featured: false,
    image: "/RoomsPageImages/GuestDining.webp",
    alt: "Guests sharing a memorable restaurant experience",
    review: "A beautiful escape from the everyday.",
    guest: "A Happy Guest",
    rating: 5,
  },
  {
    id: 3,
    featured: false,
    image: "/RoomsPageImages/GuestMoments.jpg",
    alt: "Guests enjoying time together",
    review: "Thoughtful service and moments we will cherish.",
    guest: "A Happy Guest",
    rating: 5,
  },
];

// Copy for the shared RoomCard (home trending stays, rooms grid, related rooms)
export const roomCardContent = {
  favouriteLabel: (room: string) => `Toggle favourite for ${room}`,
  guests: (guests: number) => `${guests} Guests`,
  perNight: "/ night",
  defaultLinkLabel: (room: string) => `Enquire about ${room}`,
};
