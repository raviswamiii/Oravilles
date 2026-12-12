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

/** Reads a whole-number query value; `fallback` when missing or not a number. */
const readCount = (value: string | null, fallback: number) => {
  if (value === null || value.trim() === "") return fallback;
  const count = Math.floor(Number(value));
  return Number.isFinite(count) ? count : fallback;
};

/**
 * The stay a search (the URL query) asks for, made to fit this room type.
 *
 * - Dates are used only when both are real, check-in is not in the past
 *   and check-out is after check-in; otherwise tonight → tomorrow, and
 *   `datesReplaced` says so. (`today` is "" until the browser's date is
 *   known; no dates then.)
 * - `placed` is the part of the search's party already in the cart in
 *   other rooms for the same dates. When the search is for several rooms
 *   only the rest of the party is offered here, keeping one adult back for
 *   each room still to add.
 * - Rooms are capped at the hotel's inventory of this type, and the party
 *   (at least one adult) is capped at the rooms' guest limit.
 * - `wasCut` is true when the search asked for more than fits.
 */
export const getSearchedStay = (
  search: SearchParamsLike | null,
  room: BookableRoom,
  today: string,
  placed: Party = { adults: 0, children: 0, rooms: 0 },
): { stay: Stay; wasCut: boolean; datesReplaced: boolean } => {
  const queryCheckIn = search?.get("checkIn") ?? null;
  const queryCheckOut = search?.get("checkOut") ?? null;
  const queryAdults = search?.get("adults") ?? null;
  const queryChildren = search?.get("children") ?? null;
  const queryRooms = search?.get("rooms") ?? null;

  const hasQueryDates = queryCheckIn !== null || queryCheckOut !== null;
  const datesAreUsable =
    isRealDate(queryCheckIn) &&
    isRealDate(queryCheckOut) &&
    queryCheckIn >= today &&
    queryCheckOut > queryCheckIn;

  const dates: StayDates = datesAreUsable
    ? { checkIn: queryCheckIn, checkOut: queryCheckOut }
    : { checkIn: today, checkOut: today ? addDays(today, 1) : "" };

  // Only judged once today is known, so the server render never warns
  const datesReplaced = !!today && hasQueryDates && !datesAreUsable;

  const searchRooms = Math.max(1, readCount(queryRooms, 1));
  const searchAdults = Math.max(1, readCount(queryAdults, 2));
  const searchChildren = Math.max(0, readCount(queryChildren, 0));

  // Several rooms searched: offer what the rooms already in the cart leave
  const splitsParty = searchRooms > 1 && placed.rooms > 0;
  const requestedRooms = splitsParty
    ? Math.max(1, searchRooms - placed.rooms)
    : searchRooms;
  const requestedAdults = splitsParty
    ? Math.max(1, searchAdults - placed.adults)
    : searchAdults;
  const requestedChildren = splitsParty
    ? Math.max(0, searchChildren - placed.children)
    : searchChildren;

  const rooms = Math.min(requestedRooms, room.totalRooms);
  const capacity = room.guests * rooms;

  // One adult stays back for each room still to add after this one
  const roomsAfterThis = requestedRooms - rooms;
  const adultsForOthers =
    requestedAdults > roomsAfterThis ? roomsAfterThis : 0;
  const adults = Math.max(
    1,
    Math.min(requestedAdults - adultsForOthers, capacity),
  );
  const children = Math.min(
    requestedChildren,
    Math.max(0, capacity - adults),
  );

  // The rest of the party is left for the other rooms of the search
  const leftOver =
    requestedAdults - adults + (requestedChildren - children) > 0;
  const wasCut =
    roomsAfterThis > 0
      ? leftOver
      : (queryRooms !== null && rooms < requestedRooms) ||
        (queryAdults !== null && adults < requestedAdults) ||
        (queryChildren !== null && children < requestedChildren);

  return {
    stay: { ...dates, adults, children, rooms },
    wasCut,
    datesReplaced,
  };
};

/** Why the stay can't be booked, or "" when it can. */
export const getAvailabilityError = (
  roomsLeft: number | null,
  rooms: number,
  bookedPeriods: string[] = [],
) =>
  roomsLeft === 0
    ? availability.fullyBooked(bookedPeriods)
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
