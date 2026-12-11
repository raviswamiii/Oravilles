// ============================================================
// ROOM DETAIL PAGE — BUILT-IN GUEST REVIEWS
// ============================================================
// Each room's rating on every page (Rooms list, Home, Wishlist, room page)
// is calculated from these reviews plus any reviews the visitor writes.
// Built-in review ids start with "seed-" so they can never be deleted
// from the room page.

export type RoomReview = {
  id: number | string;
  name: string;
  date: string;
  rating: number;
  comment: string;
  // Account that wrote it; only that account can delete it
  authorEmail?: string;
};

export const roomReviews: Record<number, RoomReview[]> = {
  // The Garden Deluxe — 4.8
  1: [
    {
      id: "seed-1-1",
      name: "Giulia Romano",
      date: "November 2026",
      rating: 5,
      comment:
        "Waking up to the garden view was the highlight of our trip. The bed was incredibly comfortable and the room felt calm and private.",
    },
    {
      id: "seed-1-2",
      name: "Daniel Hughes",
      date: "October 2026",
      rating: 5,
      comment:
        "Soft, peaceful tones and thoughtful little touches everywhere. Exactly the quiet escape we were hoping for.",
    },
    {
      id: "seed-1-3",
      name: "Aisha Khan",
      date: "September 2026",
      rating: 4,
      comment:
        "Lovely room and a wonderful team. The bathroom was a little smaller than expected, but everything was spotless.",
    },
    {
      id: "seed-1-4",
      name: "Marco Bellini",
      date: "August 2026",
      rating: 5,
      comment:
        "Perfect for a couple. Morning coffee overlooking the garden is something we still talk about.",
    },
    {
      id: "seed-1-5",
      name: "Sophie Laurent",
      date: "July 2026",
      rating: 5,
      comment:
        "Beautifully kept, very quiet and the staff remembered our preferences from day one.",
    },
  ],

  // The Heritage Deluxe — 4.9
  2: [
    {
      id: "seed-2-1",
      name: "Haruto Sato",
      date: "November 2026",
      rating: 5,
      comment:
        "The warm textures and heritage details make this room feel truly special. Plenty of space for our family of four.",
    },
    {
      id: "seed-2-2",
      name: "Emily Carter",
      date: "October 2026",
      rating: 5,
      comment:
        "Elegant without feeling formal. The kids loved it and we slept better than we do at home.",
    },
    {
      id: "seed-2-3",
      name: "Kenji Watanabe",
      date: "October 2026",
      rating: 5,
      comment:
        "Attention to detail is remarkable. Every piece of furniture feels carefully chosen.",
    },
    {
      id: "seed-2-4",
      name: "Olivia Bennett",
      date: "September 2026",
      rating: 4,
      comment:
        "Gorgeous room with a lot of character. Check-in took a little while, but the stay itself was excellent.",
    },
    {
      id: "seed-2-5",
      name: "Yuki Tanaka",
      date: "August 2026",
      rating: 5,
      comment:
        "A peaceful, beautifully designed space. We would happily book it again.",
    },
    {
      id: "seed-2-6",
      name: "Rahul Mehta",
      date: "July 2026",
      rating: 5,
      comment:
        "Comfortable king bed, calm atmosphere and genuinely kind staff. Highly recommended.",
    },
    {
      id: "seed-2-7",
      name: "Chloe Martin",
      date: "June 2026",
      rating: 5,
      comment:
        "It felt like staying somewhere with a story. Classic charm with every modern comfort.",
    },
  ],

  // The Premium Retreat — 4.9
  3: [
    {
      id: "seed-3-1",
      name: "Ananya Iyer",
      date: "November 2026",
      rating: 5,
      comment:
        "Spacious, bright and wonderfully quiet. The king bed was one of the most comfortable we have ever slept in.",
    },
    {
      id: "seed-3-2",
      name: "James Whitaker",
      date: "October 2026",
      rating: 5,
      comment:
        "Everything about this room says premium. Great lighting, plenty of storage and a lovely bathroom.",
    },
    {
      id: "seed-3-3",
      name: "Priya Sharma",
      date: "October 2026",
      rating: 5,
      comment:
        "Celebrated our anniversary here and the team made it unforgettable. Thank you for the thoughtful surprise.",
    },
    {
      id: "seed-3-4",
      name: "Lucas Moreau",
      date: "September 2026",
      rating: 5,
      comment:
        "Calm, elegant and very well maintained. Ideal for a slow, restful weekend.",
    },
    {
      id: "seed-3-5",
      name: "Neha Kapoor",
      date: "August 2026",
      rating: 4,
      comment:
        "Beautiful room and great service. Breakfast could have more variety, but the room itself was perfect.",
    },
    {
      id: "seed-3-6",
      name: "Thomas Reid",
      date: "July 2026",
      rating: 5,
      comment:
        "Generous space and a real sense of privacy. One of our favourite stays this year.",
    },
    {
      id: "seed-3-7",
      name: "Meera Nair",
      date: "June 2026",
      rating: 5,
      comment:
        "Warm hospitality from start to finish. The room felt like a private retreat.",
    },
  ],

  // The Executive Premium — 4.8
  4: [
    {
      id: "seed-4-1",
      name: "Jack Thompson",
      date: "November 2026",
      rating: 5,
      comment:
        "The seating area was perfect for winding down after long days. Stylish, roomy and very comfortable.",
    },
    {
      id: "seed-4-2",
      name: "Charlotte Evans",
      date: "October 2026",
      rating: 4,
      comment:
        "Elegant room with plenty of space for four. The air conditioning was a little noisy at night, otherwise excellent.",
    },
    {
      id: "seed-4-3",
      name: "Liam O'Connor",
      date: "September 2026",
      rating: 5,
      comment:
        "Great for a work trip that turned into a mini holiday. Fast Wi-Fi and a lovely place to relax.",
    },
    {
      id: "seed-4-4",
      name: "Isla Robinson",
      date: "August 2026",
      rating: 5,
      comment:
        "Calm, sophisticated and spotless. The staff went above and beyond for us.",
    },
    {
      id: "seed-4-5",
      name: "Noah Williams",
      date: "July 2026",
      rating: 5,
      comment:
        "Relaxing, refined and great value for the space. We would choose this room again.",
    },
  ],

  // The Heritage Suite — 4.9
  5: [
    {
      id: "seed-5-1",
      name: "Sakura Yamamoto",
      date: "November 2026",
      rating: 5,
      comment:
        "It is easy to see why this suite is so loved. Spacious, serene and full of beautiful details.",
    },
    {
      id: "seed-5-2",
      name: "Oliver Grant",
      date: "October 2026",
      rating: 5,
      comment:
        "The lounge area made the stay feel like a private apartment. Truly memorable.",
    },
    {
      id: "seed-5-3",
      name: "Hana Kobayashi",
      date: "October 2026",
      rating: 5,
      comment:
        "Elegant heritage design with every modern comfort. The bed was dreamy.",
    },
    {
      id: "seed-5-4",
      name: "Amelia Clarke",
      date: "September 2026",
      rating: 4,
      comment:
        "A gorgeous suite. Some street noise in the early morning, but the team kindly offered earplugs and an extra blanket.",
    },
    {
      id: "seed-5-5",
      name: "Ren Ito",
      date: "August 2026",
      rating: 5,
      comment:
        "Thoughtful service and a beautifully kept suite. We felt truly looked after.",
    },
    {
      id: "seed-5-6",
      name: "Grace Mitchell",
      date: "July 2026",
      rating: 5,
      comment:
        "Our favourite stay of the year. Every corner of this suite is considered.",
    },
    {
      id: "seed-5-7",
      name: "Arjun Desai",
      date: "June 2026",
      rating: 5,
      comment:
        "Plenty of room for three, wonderfully quiet and the staff were exceptional.",
    },
  ],

  // The Signature Suite — 5.0
  6: [
    {
      id: "seed-6-1",
      name: "Francesca Ricci",
      date: "November 2026",
      rating: 5,
      comment:
        "Pure luxury. The bedding, the styling and the service were all flawless.",
    },
    {
      id: "seed-6-2",
      name: "William Foster",
      date: "October 2026",
      rating: 5,
      comment:
        "Sophisticated, spacious and incredibly comfortable. Worth every bit.",
    },
    {
      id: "seed-6-3",
      name: "Elena Conti",
      date: "September 2026",
      rating: 5,
      comment:
        "We celebrated a birthday here and it could not have been more perfect.",
    },
    {
      id: "seed-6-4",
      name: "Henry Collins",
      date: "August 2026",
      rating: 5,
      comment:
        "A signature stay in every sense. Beautiful design and genuinely warm hospitality.",
    },
    {
      id: "seed-6-5",
      name: "Ava Morgan",
      date: "July 2026",
      rating: 5,
      comment:
        "Elegant, calm and immaculately kept. We did not want to check out.",
    },
  ],

  // The Royal Residence — 5.0
  7: [
    {
      id: "seed-7-1",
      name: "Ethan Clarke",
      date: "November 2026",
      rating: 5,
      comment:
        "Grand, spacious and perfect for our family of five. It felt like our own private residence.",
    },
    {
      id: "seed-7-2",
      name: "Mia Harrison",
      date: "October 2026",
      rating: 5,
      comment:
        "Elegant furnishings and so much space. The service was discreet and exceptional.",
    },
    {
      id: "seed-7-3",
      name: "Benjamin Scott",
      date: "September 2026",
      rating: 5,
      comment:
        "The most impressive room we have stayed in. Every detail felt exclusive.",
    },
    {
      id: "seed-7-4",
      name: "Zoe Patel",
      date: "August 2026",
      rating: 5,
      comment:
        "Luxurious from the moment we walked in. The kids still talk about it.",
    },
    {
      id: "seed-7-5",
      name: "Samuel Turner",
      date: "July 2026",
      rating: 5,
      comment:
        "Exceptional comfort and a truly welcoming team. Absolutely worth it.",
    },
  ],

  // The Maharaja Retreat — 5.0
  8: [
    {
      id: "seed-8-1",
      name: "Vikram Singh",
      date: "November 2026",
      rating: 5,
      comment:
        "Timeless elegance with royal touches everywhere. An unforgettable stay.",
    },
    {
      id: "seed-8-2",
      name: "Isabella Wright",
      date: "October 2026",
      rating: 5,
      comment:
        "Luxurious bedding, beautiful decor and service that made us feel like royalty.",
    },
    {
      id: "seed-8-3",
      name: "Aditya Rao",
      date: "September 2026",
      rating: 5,
      comment:
        "Spacious, serene and full of character. The best room we have booked anywhere.",
    },
    {
      id: "seed-8-4",
      name: "Hannah Lewis",
      date: "August 2026",
      rating: 5,
      comment:
        "Every detail was perfect, from the welcome to the turndown service.",
    },
    {
      id: "seed-8-5",
      name: "Kabir Malhotra",
      date: "July 2026",
      rating: 5,
      comment:
        "A truly regal experience. Peaceful, elegant and beautifully cared for.",
    },
  ],
};

export const isBuiltInReview = (review: RoomReview) =>
  String(review.id).startsWith("seed-");

export const getBuiltInReviews = (roomId: number | string): RoomReview[] =>
  roomReviews[Number(roomId)] ?? [];

// Average of the given reviews, rounded to one decimal (0 when empty)
export const calculateRating = (reviews: RoomReview[]) => {
  if (!reviews.length) return 0;

  const average =
    reviews.reduce((total, review) => total + review.rating, 0) /
    reviews.length;

  return Math.round(average * 10) / 10;
};

export const getBuiltInRating = (roomId: number | string) =>
  calculateRating(getBuiltInReviews(roomId));
