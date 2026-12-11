import type { Metadata } from "next";
import { wishlistSeo } from "@/app/data/wishlistData";
import WishlistHero from "@/app/wishlist/_components/WishlistHero";
import WishlistCollection from "@/app/wishlist/_components/WishlistCollection";
import WishlistEmpty from "@/app/wishlist/_components/WishlistEmpty";
import WishlistBottomCta from "@/app/wishlist/_components/WishlistBottomCta";

// The layout's sign-in gate renders this page only for a signed-in
// browser, so Next can't prerender it to validate instant navigation.
// Opt out (as the Next docs suggest for gated segments).
export const instant = false;

// A personal page: kept out of search results, links still followed
export const metadata: Metadata = {
  title: { absolute: wishlistSeo.title },
  description: wishlistSeo.description,
  robots: { index: false, follow: true },
};

/**
 * Wishlist page, composed on the server. The saved rooms live in the
 * browser, so the count and the grid are client islands; the static
 * empty state and bottom CTA are passed in as Server Components.
 * The sign-in gate is in layout.tsx.
 */
export default function WishlistPage() {
  return (
    <main className="overflow-hidden">
      <WishlistHero />
      <WishlistCollection
        emptyState={<WishlistEmpty />}
        bottomCta={<WishlistBottomCta />}
      />
    </main>
  );
}
