import Link from "next/link";
import { BedDouble, CalendarDays, MapPin, Users } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { bookingsPageContent } from "@/app/data/bookingsData";
import { stayUnits } from "@/app/data/cartData";
import { formatCurrency } from "@/app/components/Currency";
import { plural } from "@/app/lib/cart";
import {
  CANCELLED_STATUS,
  formatBookingDate,
  type BookedStay,
  type BookingRequest,
} from "@/app/bookings/_lib/bookingRequests";
import CancelBookingControls from "@/app/bookings/_components/CancelBookingControls";

type BookingCardProps = {
  booking: BookingRequest;
  /** Visitor's local date ("" until known); decides if it can be cancelled. */
  today: string;
  isConfirmingCancel: boolean;
  onRequestCancel: () => void;
  onConfirmCancel: () => void;
  onKeep: () => void;
};

const { card: text } = bookingsPageContent;

/** One stay of the booking: room link, place, dates, party and price. */
function BookedStayRow({ item }: { item: BookedStay }) {
  const rooms = Number(item.rooms) || 1;

  return (
    <div className="grid grid-cols-1 gap-4 py-5 sm:grid-cols-[1fr_auto] sm:items-end">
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
            {formatBookingDate(item.checkIn)} –{" "}
            {formatBookingDate(item.checkOut)}
          </span>
          <span className="flex items-center gap-2">
            <Users size={12} />
            {plural(item.adults, stayUnits.adult)}
            {item.children > 0 &&
              `, ${plural(item.children, stayUnits.child)}`}
          </span>
          <span className="flex items-center gap-2">
            <BedDouble size={12} />
            {plural(rooms, stayUnits.room)} ·{" "}
            {plural(item.nights, stayUnits.night)}
          </span>
        </div>
      </div>

      <p className={`${cormorant.className} text-2xl`}>
        {formatCurrency(item.totalPrice)}
      </p>
    </div>
  );
}

/**
 * One booking request: reference, dates requested/cancelled, status,
 * its stays, the total and the cancel controls. Stateless; the page owns
 * which booking is waiting for confirmation.
 */
export default function BookingCard({
  booking,
  today,
  isConfirmingCancel,
  onRequestCancel,
  onConfirmCancel,
  onKeep,
}: BookingCardProps) {
  const isCancelled = booking.status === CANCELLED_STATUS;
  const firstCheckIn = booking.items.map((item) => item.checkIn).sort()[0];
  // A stay can be cancelled up to and including its first check-in day
  const canCancel = !isCancelled && !!today && firstCheckIn >= today;
  // Pending, but the check-in day is already behind us
  const isPastCancelWindow = !isCancelled && !!today && !canCancel;

  return (
    <article className="rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
      {/* BOOKING HEADER */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div>
          <p className="text-[9px] uppercase tracking-[0.18em] text-[var(--muted)]">
            {text.reference}
          </p>
          <p className="mt-1 text-sm font-medium [overflow-wrap:anywhere]">
            {booking.id}
          </p>
          <p className="mt-1 text-[10px] text-[var(--muted)]">
            {text.requestedOn} {formatBookingDate(booking.submittedAt)}
            {isCancelled &&
              booking.cancelledAt &&
              ` · ${text.cancelledOn} ${formatBookingDate(booking.cancelledAt)}`}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-[9px] uppercase tracking-wider ${
            isCancelled
              ? "border border-[var(--border)] text-[var(--muted)]"
              : "bg-[var(--primary)] text-[var(--on-primary)]"
          }`}
        >
          {isCancelled ? text.statusCancelled : text.statusPending}
        </span>
      </div>

      {/* STAYS */}
      <div className="divide-y divide-[var(--border)]">
        {booking.items.map((item) => (
          <BookedStayRow key={item.id} item={item} />
        ))}
      </div>

      {/* TOTAL + CANCEL */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
        <div>
          <p className="text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
            {text.total}
          </p>
          <p className={`${cormorant.className} mt-1 text-3xl`}>
            {formatCurrency(booking.subtotal)}
          </p>
        </div>

        {canCancel && (
          <CancelBookingControls
            isConfirming={isConfirmingCancel}
            onRequest={onRequestCancel}
            onConfirm={onConfirmCancel}
            onKeep={onKeep}
          />
        )}

        {isPastCancelWindow && (
          <p className="max-w-[260px] text-[10px] leading-[1.7] text-[var(--muted)]">
            {bookingsPageContent.cancel.closed}
          </p>
        )}
      </div>
    </article>
  );
}
