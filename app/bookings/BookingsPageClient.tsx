"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import {
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  ClipboardList,
  MapPin,
  Users,
} from "lucide-react";
import { formatCurrency } from "../components/Currency";
import { getCurrentUser } from "@/app/utils/auth";
import { BOOKING_REQUESTS_KEY } from "@/app/utils/roomAvailability";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

type BookedStay = {
  id: string;
  roomId: number | string;
  roomName: string;
  location: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms?: number;
  nights: number;
  totalPrice: number;
};

type BookingRequest = {
  id: string;
  userEmail?: string;
  items: BookedStay[];
  subtotal: number;
  submittedAt: string;
  status: string;
  cancelledAt?: string;
};

const formatDate = (date: string) =>
  new Date(date.length === 10 ? `${date}T12:00:00` : date).toLocaleDateString(
    "en-IN",
    { day: "2-digit", month: "short", year: "numeric" },
  );

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

const getLocalToday = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate(),
  ).padStart(2, "0")}`;
};

const readAllRequests = (): BookingRequest[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(BOOKING_REQUESTS_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const BookingsPageClient = () => {
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [today, setToday] = useState("");
  // Booking waiting for the guest to confirm the cancellation
  const [pendingCancel, setPendingCancel] = useState<string | null>(null);

  // Only this account's bookings, newest first
  const loadBookings = () => {
    const email = getCurrentUser()?.email;

    setBookings(
      email
        ? readAllRequests()
            .filter((request) => request.userEmail === email)
            .reverse()
        : [],
    );
    setToday(getLocalToday());
    setLoaded(true);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const cancelBooking = (bookingId: string) => {
    const email = getCurrentUser()?.email;

    const updated = readAllRequests().map((request) =>
      request.id === bookingId && request.userEmail === email
        ? {
            ...request,
            status: "Cancelled",
            cancelledAt: new Date().toISOString(),
          }
        : request,
    );

    localStorage.setItem(BOOKING_REQUESTS_KEY, JSON.stringify(updated));
    setPendingCancel(null);
    loadBookings();
  };

  if (!loaded) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center">
        <p className="text-xs text-[var(--muted)]">Loading your bookings...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      {/* PAGE INTRO */}
      <section className="pt-12 pb-10 lg:pt-16 lg:pb-14">
        <p className="mb-4 text-[9px] uppercase tracking-[0.25em] text-[var(--primary)]">
          Your reservations
        </p>

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <h1
            className={`${cormorant.className} text-6xl font-medium leading-none sm:text-7xl lg:text-8xl`}
          >
            My Bookings<span className="text-[var(--primary)]">.</span>
          </h1>

          <p className="flex items-center gap-3 text-xs text-[var(--muted)]">
            <ClipboardList
              size={17}
              strokeWidth={1.4}
              className="text-[var(--primary)]"
            />
            {plural(bookings.length, "booking", "bookings")}
          </p>
        </div>
      </section>

      {bookings.length === 0 ? (
        <section className="flex min-h-[380px] flex-col items-center justify-center border-y border-[var(--border)] px-5 text-center">
          <p className="mb-3 text-[9px] uppercase tracking-[0.25em] text-[var(--primary)]">
            No bookings yet
          </p>

          <h2 className={`${cormorant.className} text-4xl sm:text-5xl`}>
            Your next stay starts here.
          </h2>

          <p className="mt-4 max-w-[380px] text-xs leading-7 text-[var(--muted)]">
            Booking requests you send from your cart will appear here.
          </p>

          <Link
            href="/rooms"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[var(--foreground)] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--background)] transition-opacity hover:opacity-80"
          >
            Explore rooms
            <ArrowUpRight size={15} />
          </Link>
        </section>
      ) : (
        <section className="space-y-8 pb-16">
          {bookings.map((booking) => {
            const isCancelled = booking.status === "Cancelled";
            const firstCheckIn = booking.items
              .map((item) => item.checkIn)
              .sort()[0];
            // A stay can be cancelled until its first check-in day
            const canCancel = !isCancelled && !!today && firstCheckIn > today;

            return (
              <article
                key={booking.id}
                className="rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
              >
                {/* BOOKING HEADER */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.18em] text-[var(--muted)]">
                      Booking reference
                    </p>
                    <p className="mt-1 text-sm font-medium [overflow-wrap:anywhere]">
                      {booking.id}
                    </p>
                    <p className="mt-1 text-[10px] text-[var(--muted)]">
                      Requested on {formatDate(booking.submittedAt)}
                      {isCancelled &&
                        booking.cancelledAt &&
                        ` · Cancelled on ${formatDate(booking.cancelledAt)}`}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-[9px] uppercase tracking-wider ${
                      isCancelled
                        ? "border border-[var(--border)] text-[var(--muted)]"
                        : "bg-[var(--primary)] text-[var(--on-primary)]"
                    }`}
                  >
                    {isCancelled ? "Cancelled" : "Awaiting confirmation"}
                  </span>
                </div>

                {/* STAYS */}
                <div className="divide-y divide-[var(--border)]">
                  {booking.items.map((item) => {
                    const rooms = Number(item.rooms) || 1;

                    return (
                      <div
                        key={item.id}
                        className="grid grid-cols-1 gap-4 py-5 sm:grid-cols-[1fr_auto] sm:items-end"
                      >
                        <div className="min-w-0">
                          <Link
                            href={`/rooms/${item.roomId}`}
                            className={`${cormorant.className} text-2xl leading-tight transition-colors hover:text-[var(--primary)] sm:text-3xl`}
                          >
                            {item.roomName}
                          </Link>

                          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[11px] text-[var(--muted)]">
                            <span className="flex items-center gap-2">
                              <MapPin size={12} />
                              {item.location}
                            </span>
                            <span className="flex items-center gap-2">
                              <CalendarDays size={12} />
                              {formatDate(item.checkIn)} –{" "}
                              {formatDate(item.checkOut)}
                            </span>
                            <span className="flex items-center gap-2">
                              <Users size={12} />
                              {plural(item.adults, "adult", "adults")}
                              {item.children > 0 &&
                                `, ${plural(item.children, "child", "children")}`}
                            </span>
                            <span className="flex items-center gap-2">
                              <BedDouble size={12} />
                              {plural(rooms, "room", "rooms")} ·{" "}
                              {plural(item.nights, "night", "nights")}
                            </span>
                          </div>
                        </div>

                        <p className={`${cormorant.className} text-2xl`}>
                          {formatCurrency(item.totalPrice)}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* TOTAL + CANCEL */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
                      Estimated total
                    </p>
                    <p className={`${cormorant.className} mt-1 text-3xl`}>
                      {formatCurrency(booking.subtotal)}
                    </p>
                  </div>

                  {canCancel &&
                    (pendingCancel === booking.id ? (
                      <div
                        role="group"
                        aria-label="Confirm cancellation"
                        className="flex flex-wrap items-center gap-2 text-[11px]"
                      >
                        <span className="text-[var(--muted)]">
                          Cancel this booking?
                        </span>
                        <button
                          type="button"
                          onClick={() => cancelBooking(booking.id)}
                          className="rounded-full bg-[var(--primary)] px-4 py-2 font-semibold text-[var(--on-primary)]"
                        >
                          Yes, cancel
                        </button>
                        <button
                          type="button"
                          autoFocus
                          onClick={() => setPendingCancel(null)}
                          className="rounded-full border border-[var(--border)] px-4 py-2 font-semibold"
                        >
                          Keep booking
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPendingCancel(booking.id)}
                        className="rounded-full border border-[var(--border)] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                      >
                        Cancel booking
                      </button>
                    ))}
                </div>
              </article>
            );
          })}

          <p className="text-[10px] leading-[1.8] text-[var(--muted)]">
            Our team confirms availability and pricing for every request by
            email. Bookings are saved in this browser.
          </p>
        </section>
      )}
    </main>
  );
};

export default BookingsPageClient;
