import type { Metadata } from "next";
import { BRAND_NAME } from "../components/brand";
import RequireSignIn from "../components/RequireSignIn";
import BookingsPageClient from "./BookingsPageClient";

export const metadata: Metadata = {
  title: { absolute: `My Bookings | ${BRAND_NAME}` },
  description: "See and manage your booking requests.",
  robots: { index: false, follow: true },
};

export default function BookingsPage() {
  return (
    <RequireSignIn message="Please sign in to see your bookings.">
      <BookingsPageClient />
    </RequireSignIn>
  );
}
