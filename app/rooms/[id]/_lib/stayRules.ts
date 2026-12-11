/**
 * Booking rules for the room page: which stay the booking card starts
 * with, how many nights it is, and when it cannot be booked. Pure
 * functions, so they run the same on the server and in the browser.
 */

import { toISODate } from "@/app/lib/stayDates";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";

/** Check-in/check-out as local "YYYY-MM-DD" strings ("" = not known yet). */
export type StayDates = { checkIn: string; checkOut: string };

/** Who is staying and in how many rooms of this type. */
export type Party = { adults: number; children: number; rooms: number };

export type Stay = StayDates & Party;

/** The room fields the booking rules need. */
export type BookableRoom = { guests: number; totalRooms: number };

type SearchParamsLike = { get: (name: string) => string | null };

const { availability } = detailedRoomPageContent.booking;

/** "2026-12-10" + 1 -> "2026-12-11" (midday avoids time-zone slips). */
export const addDays = (date: string, days: number) => {
  const result = new Date(`${date}T12:00:00`);
  result.setDate(result.getDate() + days);
  return toISODate(result);
};

/** Nights between the dates, at least 1 (also while a date is missing). */
export const countNights = ({ checkIn, checkOut }: StayDates) => {
  if (!checkIn || !checkOut) return 1;

  const start = new Date(`${checkIn}T12:00:00`);
  const end = new Date(`${checkOut}T12:00:00`);

  return Math.max(
    1,
    Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)),
  );
};

// "YYYY-MM-DD" that is also a real calendar day (rejects "2026-02-31")
const isRealDate = (value: string | null): value is string =>
  !!value &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  toISODate(new Date(`${value}T12:00:00`)) === value;

/**
 * The stay a search (the URL query) asks for, made to fit this room type.
 *
 * - Dates are used only when both are real, check-in is not in the past
 *   and check-out is after check-in; otherwise tonight → tomorrow.
 *   (`today` is "" until the browser's date is known; no dates then.)
 * - Rooms are capped at the hotel's inventory of this type. Every room
 *   needs one adult, and the party is capped at the rooms' guest limit.
 * - `wasCut` is true when the search asked for more than fits.
 */
export const getSearchedStay = (
  search: SearchParamsLike | null,
  room: BookableRoom,
  today: string,
): { stay: Stay; wasCut: boolean } => {
  const queryCheckIn = search?.get("checkIn") ?? null;
  const queryCheckOut = search?.get("checkOut") ?? null;
  const queryAdults = search?.get("adults") ?? null;
  const queryChildren = search?.get("children") ?? null;
  const queryRooms = search?.get("rooms") ?? null;

  const dates: StayDates =
    isRealDate(queryCheckIn) &&
    isRealDate(queryCheckOut) &&
    queryCheckIn >= today &&
    queryCheckOut > queryCheckIn
      ? { checkIn: queryCheckIn, checkOut: queryCheckOut }
      : { checkIn: today, checkOut: today ? addDays(today, 1) : "" };

  const requestedRooms = Math.max(1, Math.floor(Number(queryRooms)) || 1);
  const requestedAdults = Math.max(1, Number(queryAdults) || 2);
  const requestedChildren = Math.max(0, Number(queryChildren) || 0);

  const rooms = Math.min(requestedRooms, room.totalRooms);
  const capacity = room.guests * rooms;
  const adults = Math.min(Math.max(requestedAdults, rooms), capacity);
  const children = Math.min(
    requestedChildren,
    Math.max(0, capacity - adults),
  );

  const wasCut =
    (queryRooms !== null && rooms < requestedRooms) ||
    (queryAdults !== null && adults < requestedAdults) ||
    (queryChildren !== null && children < requestedChildren);

  return { stay: { ...dates, adults, children, rooms }, wasCut };
};

/** Why the stay can't be booked, or "" when it can. */
export const getAvailabilityError = (
  roomsLeft: number | null,
  rooms: number,
) =>
  roomsLeft === 0
    ? availability.fullyBooked
    : roomsLeft !== null && rooms > roomsLeft
      ? availability.onlyLeft(roomsLeft)
      : "";

/** This room page with the stay in the query, to come back to after sign-in. */
export const getStayPath = (roomId: number, stay: Stay) =>
  `/rooms/${roomId}?${new URLSearchParams({
    checkIn: stay.checkIn,
    checkOut: stay.checkOut,
    adults: String(stay.adults),
    children: String(stay.children),
    rooms: String(stay.rooms),
  }).toString()}`;
