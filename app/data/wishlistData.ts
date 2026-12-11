import { BRAND_NAME } from "@/app/lib/brand";

export const wishlistSeo = {
  title: `Your Wishlist | ${BRAND_NAME}`,
  description: "The stays you have saved to come back to later.",
  signInMessage: "Please sign in to view your wishlist.",
};

export const wishlistPageContent = {
  hero: {
    heading: "Your Saved Stays",
    savedCount: (count: number) =>
      `${count} ${count === 1 ? "Saved Stay" : "Saved Stays"}`,
  },

  collection: {
    heading: "Places to dream about.",
    clear: "Clear wishlist",
  },

  card: {
    removeLabel: (roomName: string) => `Remove ${roomName} from wishlist`,
    ratingSuffix: "Guest Rating",
    guests: "Guests",
    priceFrom: "Starting from",
    perNight: "/ night",
    viewRoom: "View Room",
  },

  emptyState: {
    heading: "Your next escape awaits.",
    description:
      "When a room catches your eye, save it here. Your favourite stays will be waiting for you whenever you return.",
    cta: "Explore our rooms",
  },

  bottomCta: {
    heading: "There's more to discover.",
    link: "Explore more stays",
  },
};
