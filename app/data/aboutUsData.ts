import { BRAND_NAME } from "@/app/lib/brand";

// =========================================================
// 1. HERO SECTION
// =========================================================

export const aboutUsHero = {
  heading: "Beautiful Stays",

  description:
    "Discover a more meaningful way to travel, where every place has something special to offer.",

  stayHighlights: [
    {
      title: "Thoughtful Living",
      image: "/AboutUsPageImages/ThoughtfulLiving.jpg",
      alt: "Elegant luxury hotel suite",
    },
    {
      title: "Remarkable Destinations",
      image: "/AboutUsPageImages/RemarkableDestinations.jpg",
      alt: "Beautiful architectural hotel exterior",
    },
    {
      title: "Meaningful Experiences",
      image: "/AboutUsPageImages/MeaningfulExperiences.jpg",
      alt: "Sophisticated luxury hotel living space",
    },
  ],
};

// =========================================================
// 2. OUR STORY SECTION
// =========================================================

export const aboutUsStory = {
  heading: "Where every stay becomes",
  highlightedHeading: "a story.",

  // Our Belief
  belief: {
    heading: "Travel is not just about where you go.",

    description:
      "It is about how a place makes you feel, the moments you discover, and the memories you carry with you.",
  },

  // Main Story Image
  mainImage: {
    src: "/AboutUsPageImages/OurStory.jpg",
    alt: "Luxury resort surrounded by tropical nature",
  },

  imageCaption: "The beauty of getting away.",

  // Our Approach
  approach: {
    heading: "Thoughtful stays. Meaningful moments.",

    description:
      `At ${BRAND_NAME}, We bring beautiful places and thoughtful hospitality together to make every journey feel special.`,

    ctaText: "Explore Our Stays",
    ctaHref: "/rooms#room-collection",

    image: {
      src: "/AboutUsPageImages/OurApproach.jpg",
      alt: "Elegant and thoughtfully designed hotel interior",
    },
  },
};

// =========================================================
// 3. BRAND PHILOSOPHY / OUR VALUES SECTION
// =========================================================

export const aboutUsValues = {
  heading: "Hospitality is found in",
  highlightedHeading: "the details.",

  values: [
    {
      title: "Thoughtful Hospitality",

      description:
        "We believe true luxury is found in the little things. Every detail matters when it comes to creating a stay that feels personal, welcoming, and memorable.",
    },
    {
      title: "Exceptional Experiences",

      description:
        "From beautiful surroundings to carefully considered spaces, we celebrate experiences that make every journey feel a little more extraordinary.",
    },
    {
      title: "Meaningful Escapes",

      description:
        "We believe travel should be more than simply visiting a destination. It should give you the opportunity to slow down, reconnect, and discover something new.",
    },
  ],
};

// =========================================================
// 4. OUR EXPERIENCE SECTION
// =========================================================

export const aboutUsExperiences = {
  heading: "More than a destination.",
  highlightedHeading: "A feeling to remember.",

  // Label over the large featured image
  featuredLabel: "THE HIGHLIGHT",

  experiences: [
    {
      title: "Beautifully Considered Spaces",

      description:
        "Discover thoughtfully selected spaces where beautiful design meets everyday comfort.",

      image: "/AboutUsPageImages/BeautifulSpaces.jpg",

      alt: "Beautifully designed hotel accommodation",
    },
    {
      title: "Moments Worth Remembering",

      description:
        "From peaceful mornings to unforgettable evenings, make room for moments that matter.",

      image: "/AboutUsPageImages/MemorableMoments.jpg",

      alt: "Memorable hotel and resort experience",
    },
    {
      title: "Destinations to Discover",

      description:
        "Explore inspiring surroundings and discover places that make you want to stay a little longer.",

      image: "/AboutUsPageImages/DestinationsToDiscover.jpg",

      alt: "Beautiful destination surrounded by nature",
    },
  ],
};

// =========================================================
// 5. BRAND STATEMENT SECTION
// =========================================================

export const aboutUsBrandStatement = {
  heading: "Not just a destination.",
  highlightedHeading: "A feeling to remember.",

  description:
    "Wherever life takes you, we believe there is always room for a little more beauty, comfort, and discovery.",

  backgroundImage: {
    src: "/AboutUsPageImages/BrandStatement.jpg",
    alt: "Peaceful ocean landscape",
  },
};

// =========================================================
// 6. FINAL CALL TO ACTION SECTION
// =========================================================

export const aboutUsFinalSection = {
  heading: "Your next beautiful",
  highlightedHeading: "escape awaits.",

  ctaText: "Explore Our Collection",
  ctaHref: "/rooms#room-collection",
};
