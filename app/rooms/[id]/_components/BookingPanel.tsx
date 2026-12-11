"use client";

import { useSearchParams } from "next/navigation";
import BookingCard, {
  type BookingRoom,
} from "@/app/rooms/[id]/_components/BookingCard";

/**
 * Feeds the URL query (dates and party from a search) into the booking
 * card. Keyed on the query, so a new search starts the card afresh rather
 * than keeping the previous picks. Owns no state.
 *
 * useSearchParams makes this request-time only: render it inside
 * <Suspense> (the page uses a query-less BookingCard as the fallback).
 */
export default function BookingPanel({ room }: { room: BookingRoom }) {
  const searchParams = useSearchParams();

  return (
    <BookingCard
      key={searchParams.toString()}
      room={room}
      search={searchParams}
    />
  );
}
