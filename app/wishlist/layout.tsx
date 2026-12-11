import type { Metadata } from "next";
import { BRAND_NAME } from "../components/brand";

// The wishlist page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: { absolute: `Your Wishlist | ${BRAND_NAME}` },
  description: "The stays you have saved to come back to later.",
};

export default function WishlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
