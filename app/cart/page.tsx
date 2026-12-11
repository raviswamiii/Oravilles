import type { Metadata } from "next";
import { SITE_URL } from "@/app/lib/site";
import { BRAND_NAME } from "@/app/lib/brand";
import { cartSeo } from "@/app/data/cartData";
import RequireSignIn from "@/app/components/RequireSignIn";
import CartView from "@/app/cart/_components/CartView";
import EmptyCart from "@/app/cart/_components/EmptyCart";

const canonicalUrl = `${SITE_URL}/cart`;

// A personal page: kept out of search results, links still followed
export const metadata: Metadata = {
  title: { absolute: cartSeo.title },
  description: cartSeo.description,
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    title: cartSeo.title,
    description: cartSeo.shareDescription,
    url: canonicalUrl,
    siteName: BRAND_NAME,
  },
  twitter: {
    card: "summary",
    title: cartSeo.title,
    description: cartSeo.shareDescription,
  },
};

/** Cart page: the cart lives in the browser, so the body is a client island. */
export default function CartPage() {
  return (
    <RequireSignIn message={cartSeo.signInMessage}>
      <CartView emptyState={<EmptyCart />} />
    </RequireSignIn>
  );
}
