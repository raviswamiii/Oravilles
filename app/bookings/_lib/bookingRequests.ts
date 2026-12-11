import { BOOKING_REQUESTS_KEY } from "@/app/lib/roomAvailability";

/** One stay inside a booking request (a copy of the cart item). */
export type BookedStay = {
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

/** A request sent from the cart; stored in localStorage (no backend yet). */
export type BookingRequest = {
  id: string;
  userEmail?: string;
  items: BookedStay[];
  subtotal: number;
  submittedAt: string;
  status: string;
  cancelledAt?: string;
};

export const CANCELLED_STATUS = "Cancelled";

// Fired after this page changes the stored requests
const BOOKINGS_UPDATED_EVENT = "bookingsUpdated";

const parseRequests = (raw: string): BookingRequest[] => {
  try {
    const saved: unknown = JSON.parse(raw);
    return Array.isArray(saved) ? (saved as BookingRequest[]) : [];
  } catch {
    return [];
  }
};

// ---------- external store (for useSyncExternalStore) ----------

export const subscribeToBookings = (onChange: () => void) => {
  window.addEventListener(BOOKINGS_UPDATED_EVENT, onChange);
  return () => window.removeEventListener(BOOKINGS_UPDATED_EVENT, onChange);
};

/** The stored requests as a raw string, so snapshots compare by value. */
export const readBookingsSnapshot = () =>
  localStorage.getItem(BOOKING_REQUESTS_KEY) || "[]";

/** Only this account's requests, newest first. */
export const getAccountBookings = (raw: string, email: string | undefined) =>
  email
    ? parseRequests(raw)
        .filter((request) => request.userEmail === email)
        .reverse()
    : [];

/** Marks one of this account's requests as cancelled (frees its rooms). */
export const cancelBookingRequest = (bookingId: string, email: string) => {
  const updated = parseRequests(readBookingsSnapshot()).map((request) =>
    request.id === bookingId && request.userEmail === email
      ? {
          ...request,
          status: CANCELLED_STATUS,
          cancelledAt: new Date().toISOString(),
        }
      : request,
  );

  localStorage.setItem(BOOKING_REQUESTS_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event(BOOKINGS_UPDATED_EVENT));
};

/** "YYYY-MM-DD" stay dates and full ISO timestamps -> "10 Dec 2026". */
export const formatBookingDate = (date: string) =>
  new Date(date.length === 10 ? `${date}T12:00:00` : date).toLocaleDateString(
    "en-IN",
    { day: "2-digit", month: "short", year: "numeric" },
  );
