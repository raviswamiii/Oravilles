"use client";

import { ShieldCheck } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { formatCurrency } from "@/app/components/Currency";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import StayDateFields from "@/app/rooms/[id]/_components/StayDateFields";
import GuestSelector from "@/app/rooms/[id]/_components/GuestSelector";
import StaySummary from "@/app/rooms/[id]/_components/StaySummary";
import CartActions from "@/app/rooms/[id]/_components/CartActions";
import { useStaySelection } from "@/app/rooms/[id]/_lib/useStaySelection";
import {
  useBookedPeriods,
  useRoomsLeft,
} from "@/app/rooms/[id]/_lib/useBookingStatus";
import {
  countNights,
  getAvailabilityError,
  type BookableRoom,
} from "@/app/rooms/[id]/_lib/stayRules";
import type { CartRoom } from "@/app/rooms/[id]/_lib/roomCart";

const { booking } = detailedRoomPageContent;

export type BookingRoom = CartRoom & BookableRoom;

type BookingCardProps = {
  room: BookingRoom;
  /** The URL query the stay starts from (null: no search, use defaults). */
  search: { get: (name: string) => string | null } | null;
};

/**
 * The sticky reservation card: dates, party, price summary and the cart
 * button. Owns the chosen stay (via useStaySelection); availability and
 * cart status are read live from browser storage.
 */
export default function BookingCard({ room, search }: BookingCardProps) {
  const { today, stay, setCheckIn, setCheckOut, updateParty, searchFitNote } =
    useStaySelection(room, search);

  const roomsLeft = useRoomsLeft(room.id, stay.checkIn, stay.checkOut);
  const bookedPeriods = useBookedPeriods(room.id, stay.checkIn, stay.checkOut);
  const nights = countNights(stay);
  const totalPrice = room.price * nights * stay.rooms;

  // No more rooms than are free for the dates
  const maxRooms = roomsLeft ?? room.totalRooms;
  const availabilityError = getAvailabilityError(
    roomsLeft,
    stay.rooms,
    bookedPeriods,
  );
  const notice = availabilityError || searchFitNote;

  return (
    <div className="relative overflow-visible rounded-[28px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_20px_60px_rgba(0,0,0,0.045)]">
      {/* BOOKING HEADER */}
      <div className="border-b border-[var(--border)] p-7 sm:p-8">
        <div className="mb-5 flex items-center justify-between">
          <span className="flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1.5 text-[9px] uppercase tracking-wider">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
            {booking.badge}
          </span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div>
            <p className={`${cormorant.className} text-5xl leading-none`}>
              {formatCurrency(room.price)}
            </p>

            <p className="mt-2 text-[10px] text-[var(--muted)]">
              {booking.priceNote}
            </p>
          </div>
        </div>
      </div>

      {/* BOOKING FORM */}
      <div className="p-7 sm:p-8">
        <StayDateFields
          checkIn={stay.checkIn}
          checkOut={stay.checkOut}
          today={today}
          onCheckInChange={setCheckIn}
          onCheckOutChange={setCheckOut}
        />

        <GuestSelector
          party={stay}
          guestsPerRoom={room.guests}
          roomsLeft={roomsLeft}
          maxRooms={maxRooms}
          onChange={updateParty}
        />

        <StaySummary
          party={stay}
          pricePerNight={room.price}
          nights={nights}
          totalPrice={totalPrice}
        />

        {notice && (
          <p
            role="status"
            className="mt-6 rounded-2xl border border-[var(--primary)]/30 bg-[var(--primary)]/5 px-4 py-3 text-[10px] leading-[1.7] text-[var(--foreground)]"
          >
            {notice}
          </p>
        )}

        <CartActions
          room={room}
          stay={stay}
          nights={nights}
          totalPrice={totalPrice}
          availabilityError={availabilityError}
        />

        <div className="mt-5 flex items-start justify-center gap-2 text-center">
          <ShieldCheck
            size={13}
            className="mt-0.5 shrink-0 text-[var(--primary)]"
          />

          <p className="max-w-[270px] text-[11px] leading-[1.8] text-[var(--muted)]">
            {booking.reviewNotice}
          </p>
        </div>
      </div>
    </div>
  );
}
