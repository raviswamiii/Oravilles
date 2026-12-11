import type { ReactNode } from "react";
import { wishlistSeo } from "@/app/data/wishlistData";
import RequireSignIn from "@/app/components/RequireSignIn";

// Each account has its own wishlist, so the page needs a signed-in user.
// (Metadata, including noindex, lives in page.tsx.)
export default function WishlistLayout({ children }: { children: ReactNode }) {
  return (
    <RequireSignIn message={wishlistSeo.signInMessage}>{children}</RequireSignIn>
  );
}
