// ============================================================
// ROOM DETAIL PAGE (/rooms/[id]) — COPY
// ============================================================
// Every user-facing string on the room page. Strings that include a
// value (a count, a room name) are small functions so the wording stays
// here rather than in the components.

const plural = (count: number, one: string, many: string) =>
  count === 1 ? one : many;

/** Icon keys understood by RoomAmenities (app/rooms/[id]/_components). */
export type RoomAmenityIcon =
  | "wifi"
  | "air"
  | "tv"
  | "shower"
  | "coffee"
  | "dining"
  | "safe"
  | "housekeeping";

export const detailedRoomPageContent = {
  roomExperience: {
    eyebrow: "Designed around you",
    heading: "Everything you need",
    highlightedHeading: " to unwind.",
    description:
      "Thoughtfully considered details, generous comfort and little touches that make your stay feel like your own.",
    galleryEyebrow: "The room experience",
    galleryHeading: "A little world of your own.",
  },

  // Shown on every room page under "What this room offers" and listed as
  // amenityFeature in the page's structured data
  roomAmenities: [
    { icon: "wifi", label: "High-speed Wi-Fi" },
    { icon: "air", label: "Air conditioning" },
    { icon: "tv", label: "Smart TV" },
    { icon: "shower", label: "Rain shower" },
    { icon: "coffee", label: "Tea & coffee station" },
    { icon: "dining", label: "In-room dining" },
    { icon: "safe", label: "In-room safe" },
    { icon: "housekeeping", label: "Daily housekeeping" },
  ] satisfies { icon: RoomAmenityIcon; label: string }[],

  roomPolicies: [
    "Check-in and check-out timings will be confirmed with your reservation.",
    "Room preferences are subject to availability.",
    "Special requests can be shared with our team before arrival.",
  ],

  exploreRooms: {
    eyebrow: "Continue exploring",
    heading: "Find another place",
    highlightedHeading: " to belong.",
    description:
      "Each room has its own personality. Discover another thoughtfully designed space for your next stay.",
    allRoomsLink: "Explore all rooms",
  },

  // Unknown room id (app/rooms/[id]/not-found.tsx)
  notFound: {
    heading: "This room is unavailable.",
    backLink: "Explore all rooms",
  },

  // Title block above the gallery. The `*DesktopOnly` parts are hidden on
  // phones so all three facts fit on one line.
  intro: {
    ratingPrefixDesktopOnly: "Guest ",
    ratingLabel: "rating",
    noRatings: "No ratings yet",
    guests: (guests: number) => `Up to ${guests} guests`,
    guestsSuffixDesktopOnly: " per room",
    perNight: "/ night",
  },

  gallery: {
    mainAlt: (room: string) => `${room} main view`,
    interiorAlt: (room: string) => `${room} interior`,
    detailsAlt: (room: string) => `${room} room details`,
    additionalAlt: (room: string) => `${room} additional view`,
    viewGallery: "View gallery",
    dialogLabel: (room: string) => `${room} photo gallery`,
    close: "Close gallery",
    previous: "Previous photo",
    next: "Next photo",
    photoAlt: (room: string, photo: number) => `${room} photo ${photo}`,
    thumbnailLabel: (photo: number, total: number) =>
      `Show photo ${photo} of ${total}`,
  },

  highlights: {
    guests: (guests: number) => `${guests} Guests`,
    guestsLabel: "Maximum per room",
    bedsLabel: "Sleeping arrangement",
    sizeLabel: "Room dimensions",
    locationLabel: "Room location",
  },

  amenitiesHeading: "What this room offers",

  goodToKnow: {
    title: "Good to know",
    subtitle: "A few details before your stay",
  },

  booking: {
    badge: "Reservation",
    priceNote: "Per room, per night",

    dates: {
      label: "When would you like to stay?",
      empty: "Select date",
      closeCalendar: "Close calendar",
      previousMonth: "Previous month",
      nextMonth: "Next month",
      done: "Done",
      weekdays: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
      checkIn: {
        label: "Check in",
        hint: "Arrival date",
        panelTitle: "Arrival",
        panelSubtitle: "Choose your check-in date",
        footer: "Your stay begins here",
      },
      checkOut: {
        label: "Check out",
        hint: "Departure date",
        panelTitle: "Departure",
        panelSubtitle: "Choose your check-out date",
        footer: "Your stay ends here",
      },
    },

    guests: {
      label: "Who is coming?",
      summary: (guests: number, rooms: number) =>
        `${guests} ${plural(guests, "Guest", "Guests")} · ${rooms} ${plural(rooms, "Room", "Rooms")}`,
      summaryHint: "Select your stay details",
      panelTitle: "Your party",
      panelSubtitle: "Choose who is joining you",
      close: "Close guest selector",
      apply: "Apply selection",
      adults: {
        label: "Adults",
        hint: "Age 18 or above",
        remove: "Remove adult",
        add: "Add adult",
      },
      children: {
        label: "Children",
        hint: "Ages 0–17",
        remove: "Remove child",
        add: "Add child",
      },
      rooms: {
        label: "Rooms",
        hint: (guestsPerRoom: number, roomsLeft: number | null) =>
          `Up to ${guestsPerRoom} guests per room${
            roomsLeft !== null ? ` · ${roomsLeft} left for your dates` : ""
          }`,
        remove: "Remove room",
        add: "Add room",
      },
    },

    summary: {
      heading: "Your stay summary",
      priceLine: (price: string, nights: number, rooms: number) =>
        `${price} × ${nights} ${plural(nights, "night", "nights")}${
          rooms > 1 ? ` × ${rooms} rooms` : ""
        }`,
      guestsLabel: "Guests",
      guestsValue: (adults: number, children: number) =>
        `${adults} ${plural(adults, "adult", "adults")}${
          children > 0
            ? `, ${children} ${plural(children, "child", "children")}`
            : ""
        }`,
      totalLabel: "Estimated total",
      totalHint: (nights: number, rooms: number) =>
        `${nights} ${plural(nights, "night", "nights")} · ${rooms} ${plural(rooms, "room", "rooms")}`,
    },

    availability: {
      // `periods` are "09 Jan 2027 until 16 Jan 2027"; check-out day is free
      fullyBooked: (periods: string[]) =>
        periods.length === 0
          ? "This room is fully booked for these dates. Please try other dates."
          : `This room is booked from ${periods.join(", and from ")}. Please choose dates outside ${
              periods.length === 1 ? "this period" : "these periods"
            }.`,
      bookedPeriod: (from: string, to: string) => `${from} until ${to}`,
      onlyLeft: (roomsLeft: number) =>
        `Only ${roomsLeft} ${plural(roomsLeft, "room", "rooms")} of this type ${plural(roomsLeft, "is", "are")} left for these dates. Choose fewer rooms or other dates.`,
      searchDoesNotFit:
        "This room can't fit your whole search, so we've set the most it can take. Add another room type for the rest of your party.",
      datesReplaced:
        "The dates in your search can't be booked, so we've set tonight to tomorrow. Pick your own dates below.",
    },

    cart: {
      add: "Add to cart",
      update: "Update cart",
      view: "View cart",
      overlapNote:
        "This room is already in your cart for overlapping dates. Updating replaces it.",
      added: (rooms: number) =>
        `${rooms === 1 ? "Room" : `${rooms} rooms`} added to your cart.`,
      updated: "Your cart has been updated.",
      failed: "Unable to add this room. Please try again.",
      signInPrompt: "Please sign in to add rooms to your cart.",
    },

    reviewNotice:
      "Your request will be reviewed by our team. No payment is collected at this stage.",
  },

  relatedRooms: {
    wishlistSignInPrompt: "Please sign in to save rooms to your wishlist.",
    cardLinkLabel: (room: string) => `View and book ${room}`,
  },

  reviews: {
    heading: "Guest reviews",
    description:
      "Read about the experiences of guests who have stayed in this room.",
    write: "Write a review",
    closeForm: "Close form",
    signInPrompt: "Please sign in to write a review.",

    overview: {
      ratedLabel: (rating: string) => `Rated ${rating} out of 5`,
      count: (reviews: number) =>
        `${reviews} guest ${plural(reviews, "review", "reviews")}`,
      label: "Overall guest rating",
      starLabel: (stars: number) => `${stars} star`,
    },

    form: {
      heading: "How was your stay?",
      description: "Your feedback helps other guests make the right choice.",
      ratingLabel: "Your rating",
      rateLabel: (stars: number) => `Rate ${stars} out of 5 stars`,
      ratingValue: (stars: number) => `${stars} out of 5`,
      ratingPlaceholder: "Select your rating",
      nameLabel: "Your name",
      namePlaceholder: "Enter your name",
      commentLabel: "Your experience",
      commentPlaceholder: "Tell us what you loved about your stay...",
      submit: "Submit review",
      cancel: "Cancel",
      incomplete: "Please enter your name, select a rating, and write a review.",
    },

    list: {
      heading: "What guests are saying",
      count: (reviews: number) =>
        `${reviews} ${plural(reviews, "review", "reviews")}`,
      confirmDeleteLabel: "Confirm review deletion",
      confirmDeletePrompt: "Delete?",
      confirmDelete: "Delete",
      keep: "Keep",
      deleteTitle: "Delete review",
      deleteLabel: (name: string) => `Delete review by ${name}`,
      emptyHeading: "No reviews yet.",
      emptyDescription: "Be the first guest to share your experience.",
      showAll: (reviews: number) => `Show all ${reviews} reviews`,
      showFewer: "Show fewer reviews",
    },
  },
};
