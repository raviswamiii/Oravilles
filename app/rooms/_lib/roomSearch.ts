import { ALL_LOCATIONS, roomLocations } from "@/app/data/roomsPageData";
import { toISODate } from "@/app/lib/stayDates";

/**
 * The home-page stay search, as it arrives in the rooms page URL:
 * `/rooms?destination=Italy&checkIn=2026-12-10&checkOut=2026-12-12
 *  &adults=2&children=0&guests=2&rooms=1`.
 */
export type RoomSearch = {
  /** A known location, or "" = any destination. */
  destination: string;
  /** "YYYY-MM-DD" or "" (both set, check-out after check-in, or neither). */
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  /** Total guests; only meaningful when `hasGuests`. */
  guests: number;
  /** Rooms wanted (at least 1). */
  roomCount: number;
  hasGuests: boolean;
  hasRooms: boolean;
};

/** Plain browsing: no search in the URL. */
export const EMPTY_ROOM_SEARCH: RoomSearch = {
  destination: "",
  checkIn: "",
  checkOut: "",
  adults: 0,
  children: 0,
  guests: 0,
  roomCount: 1,
  hasGuests: false,
  hasRooms: false,
};

type SearchParamsLike = Pick<URLSearchParams, "get" | "has">;

/** Every bookable location (the location filter minus "All Locations"). */
export const LOCATIONS = roomLocations.filter(
  (place) => place !== ALL_LOCATIONS,
);

/** " italy " -> "Italy". Typed or linked names match whatever their case; "" when unknown. */
export const resolveLocation = (value: string | null) => {
  const wanted = (value ?? "").trim().toLowerCase();
  return LOCATIONS.find((place) => place.toLowerCase() === wanted) ?? "";
};

// "YYYY-MM-DD" that is also a real calendar day (rejects "2026-02-31")
const isRealDate = (value: string | null): value is string =>
  !!value &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  toISODate(new Date(`${value}T12:00:00`)) === value;

// A whole number of at least `min`, or null when missing or not a number
const readWholeNumber = (value: string | null, min: number) => {
  if (value === null || value.trim() === "") return null;
  const count = Math.floor(Number(value));
  return Number.isFinite(count) ? Math.max(min, count) : null;
};

/**
 * Reads the search from URL params. Anything unusable is dropped rather
 * than trusted: an unknown destination, dates that aren't real or are the
 * wrong way round, and counts below their minimum.
 */
export const parseRoomSearch = (params: SearchParamsLike): RoomSearch => {
  const checkIn = params.get("checkIn");
  const checkOut = params.get("checkOut");
  const datesAreValid =
    isRealDate(checkIn) && isRealDate(checkOut) && checkOut > checkIn;

  const adults = readWholeNumber(params.get("adults"), 0) ?? 0;
  const children = readWholeNumber(params.get("children"), 0) ?? 0;
  const guests = readWholeNumber(params.get("guests"), 0) ?? adults + children;

  return {
    destination: resolveLocation(params.get("destination")),
    checkIn: datesAreValid ? checkIn : "",
    checkOut: datesAreValid ? checkOut : "",
    adults,
    children,
    guests,
    roomCount: readWholeNumber(params.get("rooms"), 1) ?? 1,
    hasGuests: guests > 0,
    hasRooms: params.has("rooms"),
  };
};

/** Changes whenever the search does (not when only the filters do). */
export const getSearchKey = (search: RoomSearch) =>
  [
    search.destination,
    search.checkIn,
    search.checkOut,
    search.adults,
    search.children,
    search.guests,
    search.roomCount,
  ].join("|");

export const hasDateSearch = (search: RoomSearch) =>
  Boolean(search.checkIn && search.checkOut);

/** Whether any part of the home-page search was used. */
export const hasAnySearch = (search: RoomSearch) =>
  hasDateSearch(search) || search.hasGuests || Boolean(search.destination);

/**
 * Query string carrying the searched dates and guests on to a room page,
 * so its booking card starts with them. Plain browsing gets a clean link.
 */
export const getRoomLinkQuery = (search: RoomSearch) => {
  if (!hasDateSearch(search)) return "";

  const params = new URLSearchParams({
    checkIn: search.checkIn,
    checkOut: search.checkOut,
  });

  if (search.adults) params.set("adults", String(search.adults));
  if (search.children) params.set("children", String(search.children));
  if (search.hasRooms) params.set("rooms", String(search.roomCount));

  return `?${params.toString()}`;
};
