"use client";

import { useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { bookingsPageContent } from "@/app/data/bookingsData";
import { useCurrentUser } from "@/app/lib/auth";
import { useToday } from "@/app/hooks/useToday";
import {
  cancelBookingRequest,
  getAccountBookings,
  readBookingsSnapshot,
  subscribeToBookings,
} from "@/app/bookings/_lib/bookingRequests";
import BookingsIntro from "@/app/bookings/_components/BookingsIntro";
import BookingCard from "@/app/bookings/_components/BookingCard";

// The server can't read localStorage: null means "not loaded yet"
const getServerSnapshot = () => null;

type BookingsViewProps = {
  /** Shown when there are no bookings (a Server Component from page.tsx). */
  emptyState: ReactNode;
};

/**
 * The bookings page body: the account's booking requests from
 * localStorage, newest first, each cancellable until its first check-in.
 *
 * State: `pendingCancel`, the one booking whose cancellation is waiting
 * for a "Yes, cancel" (only one at a time).
 */
export default function BookingsView({ emptyState }: BookingsViewProps) {
  const user = useCurrentUser();
  const today = useToday();
  const [pendingCancel, setPendingCancel] = useState<string | null>(null);

  const snapshot = useSyncExternalStore<string | null>(
    subscribeToBookings,
    readBookingsSnapshot,
    getServerSnapshot,
  );
  const bookings = useMemo(
    () =>
      snapshot === null ? null : getAccountBookings(snapshot, user?.email),
    [snapshot, user?.email],
  );

  if (!bookings) {
    return (
      <main className="flex min-h-[70svh] items-center justify-center">
        <p className="text-xs text-[var(--muted)]">
          {bookingsPageContent.loading}
        </p>
      </main>
    );
  }

  const confirmCancel = (bookingId: string) => {
    if (user) cancelBookingRequest(bookingId, user.email);
    setPendingCancel(null);
  };

  return (
    <main className="min-h-screen">
      <BookingsIntro bookingCount={bookings.length} />

      {bookings.length === 0 ? (
        emptyState
      ) : (
        <section className="space-y-8 pb-16">
          {bookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              today={today}
              isConfirmingCancel={pendingCancel === booking.id}
              onRequestCancel={() => setPendingCancel(booking.id)}
              onConfirmCancel={() => confirmCancel(booking.id)}
              onKeep={() => setPendingCancel(null)}
            />
          ))}

          <p className="text-[10px] leading-[1.8] text-[var(--muted)]">
            {bookingsPageContent.footnote}
          </p>
        </section>
      )}
    </main>
  );
}
