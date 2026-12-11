import type { Metadata } from "next";
import { bookingsSeo } from "@/app/data/bookingsData";
import RequireSignIn from "@/app/components/RequireSignIn";
import BookingsView from "@/app/bookings/_components/BookingsView";
import EmptyBookings from "@/app/bookings/_components/EmptyBookings";

// A personal page: kept out of search results, links still followed
export const metadata: Metadata = {
  title: { absolute: bookingsSeo.title },
  description: bookingsSeo.description,
  robots: { index: false, follow: true },
};

/** Bookings page: requests live in the browser, so the body is a client island. */
export default function BookingsPage() {
  return (
    <RequireSignIn message={bookingsSeo.signInMessage}>
      <BookingsView emptyState={<EmptyBookings />} />
    </RequireSignIn>
  );
}
