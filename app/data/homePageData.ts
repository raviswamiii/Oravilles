import HeroImage from "@/public/HomePageImages/HeroImage.webp";
import { BRAND_NAME } from "@/app/lib/brand";

// ============================================
// 1. HERO SECTION
// ============================================

export const homeHeroData = {
  tagline: "Unforgettable Stay Experiences",
  title: "Dream Stay",
  image: HeroImage,
  imageAlt: "Luxury hotel and hospitality experience",
};

// ============================================
// 1b. HERO SEARCH (desktop bar + phone sheet)
// ============================================

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

export const homeSearchData = {
  mobilePrompt: "Start your search...",
  searchButtonLabel: "Search stays",
  openSheetLabel: "Open stay search",

  destination: {
    label: "Choose Destination",
    placeholder: "Where to?",
    popularHeading: "POPULAR DESTINATIONS",
  },

  dates: {
    label: "Select Dates",
    placeholder: "Check-in / Check-out",
    popoverTitle: "Choose Your Stay",
    checkIn: "Check-in",
    checkOut: "Check-out",
    emptyValue: "Select date",
    apply: "Apply Dates",
  },

  guests: {
    label: "Choose Occupancy",
    popoverTitle: "Guests & Rooms",
    popoverDescription: "Choose who is joining your stay.",
    apply: "Apply",
    decreaseLabel: (field: string) => `Fewer ${field.toLowerCase()}`,
    increaseLabel: (field: string) => `More ${field.toLowerCase()}`,
    summary: (guests: number, rooms: number) =>
      `${plural(guests, "Guest", "Guests")}, ${plural(rooms, "Room", "Rooms")}`,
    fields: {
      adults: { label: "Adults", description: "Age 18 or above" },
      children: { label: "Children", description: "Age 0–17" },
      rooms: { label: "Rooms", description: "How many rooms you need" },
    },
    // Shown once the Rooms stepper reaches its maximum
    roomsLimit: (maxRooms: number) =>
      `We have ${maxRooms} rooms across all our hotels.`,
  },

  error: {
    title: "Almost there!",
    closeLabel: "Close error message",
  },

  sheet: {
    label: "Search your stay",
    title: "Find your escape",
    description: "Let's plan your perfect stay.",
    closeLabel: "Close search panel",
    destinationHeading: "DESTINATION",
    destinationPlaceholder: "Where would you like to go?",
    matchingDestinations: "Matching destinations",
    availableDestinations: "Available destinations",
    noMatches: "No matching destinations found.",
    stayHeading: "YOUR STAY",
    emptyDate: "Add date",
    guestsHeading: "GUESTS & ROOMS",
    submit: "Search Stays",
  },

  errors: {
    missingDestination: "Please select a destination.",
    missingDates: "Please select your check-in and check-out dates.",
    invalidRange: "Check-out date must be after check-in date.",
    pastCheckIn: "Your check-in date has passed. Please choose new dates.",
    noAdults: "At least one adult is required.",
    noRooms: "Please select at least one room.",
    noListings: (destination: string) =>
      `We currently have no listed rooms in ${destination}. Please choose another destination.`,
    hotelTooSmall: (destination: string, hotelRooms: number) =>
      `We have only ${plural(hotelRooms, "room", "rooms")} in ${destination}. Please choose fewer rooms or another destination.`,
    hotelTooFewBeds: (destination: string, rooms: number, partySize: number) =>
      `${plural(rooms, "room", "rooms")} in ${destination} can sleep up to ${partySize} guests. Please add rooms or reduce your guest count.`,
    notEnoughLeft: (destination: string, roomsLeft: number) =>
      roomsLeft === 0
        ? `We have no rooms left in ${destination} for your dates. Please try other dates or another destination.`
        : `We have only ${plural(roomsLeft, "room", "rooms")} left in ${destination} for your dates. Please choose fewer rooms, other dates or another destination.`,
    notEnoughBedsLeft: (destination: string, rooms: number, partySize: number) =>
      `The rooms left in ${destination} for your dates can sleep up to ${partySize} guests in ${plural(rooms, "room", "rooms")}. Please add rooms, try other dates or choose another destination.`,
  },
};

// ============================================
// 2. FEATURED EXPERIENCES SECTION
// ============================================

export const featuredExperiencesData = {
  heading: "Discover Our Experiences",

  categories: ["Dining", "Relaxation", "Celebrations", "Leisure"],

  experiences: [
    // Dining
    {
      id: 1,
      name: "Fine Dining",
      category: "Dining",
      description: "An unforgettable culinary experience",
      image: "/HomePageImages/FineDining.jpg",
    },
    {
      id: 2,
      name: "Private Dining",
      category: "Dining",
      description: "Enjoy an intimate meal in an elegant setting",
      image: "/HomePageImages/PrivateDining.jpg",
    },
    {
      id: 3,
      name: "Breakfast Experience",
      category: "Dining",
      description: "Begin your day with a delightful breakfast",
      image: "/HomePageImages/Breakfast.jpg",
    },

    // Relaxation
    {
      id: 4,
      name: "Poolside Escape",
      category: "Relaxation",
      description: "Unwind beside our beautiful pool",
      image: "/HomePageImages/Poolside.jpg",
    },
    {
      id: 5,
      name: "Luxury Wellness",
      category: "Relaxation",
      description: "Rejuvenate your mind and body",
      image: "/HomePageImages/Wellness.jpg",
    },
    {
      id: 6,
      name: "Serenity Lounge",
      category: "Relaxation",
      description: "Find your peaceful corner to unwind",
      image: "/HomePageImages/SerenityLounge.jpg",
    },

    // Celebrations
    {
      id: 7,
      name: "Private Celebrations",
      category: "Celebrations",
      description: "Make your special moments memorable",
      image: "/HomePageImages/Celebrations.jpg",
    },
    {
      id: 8,
      name: "Romantic Getaway",
      category: "Celebrations",
      description: "Celebrate love with an unforgettable escape",
      image: "/HomePageImages/RomanticGetaway.jpg",
    },
    {
      id: 9,
      name: "Wedding Celebrations",
      category: "Celebrations",
      description: "A beautiful setting for your special day",
      image: "/HomePageImages/Wedding.jpg",
    },

    // Leisure
    {
      id: 10,
      name: "Garden Retreat",
      category: "Leisure",
      description: "Discover peaceful moments in lush surroundings",
      image: "/HomePageImages/Garden.jpg",
    },
    {
      id: 11,
      name: "Outdoor Adventure",
      category: "Leisure",
      description: "Explore beautiful landscapes and outdoor escapes",
      image: "/HomePageImages/Adventure.jpg",
    },
    {
      id: 12,
      name: "Evening Lounge",
      category: "Leisure",
      description: "Unwind in an inviting atmosphere after sunset",
      image: "/HomePageImages/EveningLounge.jpg",
    },
  ],

  promotion: {
    title: "Make Every Stay Special",
    description: "Discover experiences that make every stay special.",
    href: "/rooms",
    linkLabel: "Explore all rooms",
  },
};

// ============================================
// 3. HOTEL COLLECTION SECTION
// ============================================

export const hotelCollectionData = {
  heading: "Stays that make",
  highlightedHeading: "every moment special.",

  collectionDescription:
    "Beautiful spaces, thoughtful details and destinations worth travelling for. Find a place that feels like it was made just for you.",

  trendingHeading: "Top trending stays worldwide",

  featuredLabel: "Featured Stay",
  priceLabel: "Starting from",
  perNightLabel: "Per night",

  panelHeading: "A little more",
  panelHighlightedHeading: "than just a stay.",
  handpickedLabel: "Handpicked stays",
  ctaLabel: "Find your perfect stay",
  ctaHref: "/rooms#room-collection",

  allLocationsTab: "All Locations",
  viewAllLabel: "View all stays",
  emptyTitle: "No stays found",
  emptyDescription: "Explore another destination.",
  wishlistSignInMessage: "Please sign in to save rooms to your wishlist.",
};

// ============================================
// 4. FEATURED HOTELS
// ============================================

export const editorialHotelsData = [
  {
    id: 1,
    name: "The Heritage Palace",
    location: "Jaipur, India",
    price: 8500,
    rating: 5,
    description: "A royal escape filled with timeless elegance.",
    image: "/HomePageImages/HeritagePalace.jpg",
  },
  {
    id: 2,
    name: "The White Courtyard",
    location: "Kyoto, Japan",
    price: 9200,
    rating: 4,
    description: "A peaceful retreat inspired by Japanese tradition.",
    image: "/HomePageImages/WhiteCourtyard.jpg",
  },
  {
    id: 3,
    name: "Palm Beach Retreat",
    location: "Venice, Italy",
    price: 6500,
    rating: 4,
    description: "A relaxing getaway with Italian coastal charm.",
    image: "/HomePageImages/PalmBeach.jpg",
  },
  {
    id: 4,
    name: "Mountain View Lodge",
    location: "Canberra, Australia",
    price: 7200,
    rating: 5,
    description: "A scenic mountain escape surrounded by nature.",
    image: "/HomePageImages/MountainLodge.jpg",
  },
];

// ============================================
// 5. EDITORIAL SHOWCASE
// ============================================

export const editorialShowcaseData = {
  eyebrow: "A NEW WAY TO EXPERIENCE HOSPITALITY",
  captionLabel: "DISCOVER EXTRAORDINARY PLACES",
  carouselLabel: `${BRAND_NAME} stories`,
  ctaLabel: "DISCOVER OUR COLLECTION",
  ctaHref: "/rooms#room-collection",

  slides: [
    {
      title: "A stay that feels",
      highlight: "like a beautiful escape.",
      description:
        "Discover thoughtfully designed spaces, breathtaking surroundings, and moments of comfort that stay with you long after your journey ends. Every stay is an invitation to slow down and experience something extraordinary.",
      image: "/HomePageImages/WhiteCourtyard.jpg",
      alt: "Beautiful A-frame cabin surrounded by a forest",
      caption: "Where moments become memories",
    },
    {
      title: "Wake up where",
      highlight: "the ocean meets the sky.",
      description:
        "Experience the beauty of coastal living, where endless ocean views, calming sea breezes, and thoughtfully designed spaces create the perfect escape from everyday life.",
      image: "/HomePageImages/PalmBeach.jpg",
      alt: "Luxury tropical resort with a beautiful swimming pool",
      caption: "A world beyond the ordinary",
    },
    {
      title: "Find peace",
      highlight: "above the ordinary.",
      description:
        "Surrounded by breathtaking mountain landscapes, discover a quieter kind of luxury. Slow mornings, beautiful views, and meaningful moments make every stay unforgettable.",
      image: "/HomePageImages/EditorialCabin.jpg",
      alt: "Peaceful wooden mountain cabin surrounded by nature",
      caption: "A little closer to nature",
    },
    {
      title: "Experience",
      highlight: "the art of refined living.",
      description:
        "Step into a world of understated elegance, beautiful architecture, and exceptional hospitality. Every detail is thoughtfully considered to make your stay truly special.",
      image: "/HomePageImages/HeritagePalace.jpg",
      alt: "Elegant luxury boutique hotel interior",
      caption: "Elegance in every detail",
    },
  ],
};

// ============================================
// 6. NEWSLETTER SECTION
// ============================================

export const homeNewsletterData = {
  title: "Beautiful stays, delivered",
  highlightedTitle: "straight to your inbox.",
  description:
    "Travel inspiration and exclusive offers, straight to your inbox.",

  inputLabel: "Email address",
  placeholder: "Enter Email Address",
  submitLabel: "Subscribe",
  errors: {
    empty: "Please enter your email address.",
    invalid: "Please enter a valid email address, e.g. name@example.com.",
  },
  success: {
    title: "Thank you for subscribing!",
    description: "You will receive updates about our latest stays and offers.",
  },
};
