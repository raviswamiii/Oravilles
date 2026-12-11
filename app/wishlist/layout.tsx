import type { Metadata } from "next";
import { BRAND_NAME } from "../components/brand";
import RequireSignIn from "../components/RequireSignIn";

// The wishlist page is a client component, so its metadata lives here
export const metadata: Metadata = {
  title: { absolute: `Your Wishlist | ${BRAND_NAME}` },
  description: "The stays you have saved to come back to later.",
  robots: { index: false, follow: true },
};

// Each account has its own wishlist, so the page needs a signed-in user
export default function WishlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireSignIn message="Please sign in to view your wishlist.">
      {children}
    </RequireSignIn>
  );
}
