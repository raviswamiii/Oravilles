/**
 * The home-page stay search, as it arrives in the rooms page URL:
 * `/rooms?destination=Italy&checkIn=2026-12-10&checkOut=2026-12-12
 *  &adults=2&children=0&guests=2&rooms=1`.
 */
export type RoomSearch = {
  /** "" = any destination. */
  destination: string;
  /** "YYYY-MM-DD" or "". */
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

/** Reads the search from URL params; missing or bad numbers fall back. */
export const parseRoomSearch = (params: SearchParamsLike): RoomSearch => ({
  destination: params.get("destination") || "",
  checkIn: params.get("checkIn") || "",
  checkOut: params.get("checkOut") || "",
  adults: Number(params.get("adults")) || 0,
  children: Number(params.get("children")) || 0,
  guests: Number(params.get("guests")) || 0,
  roomCount: Number(params.get("rooms")) || 1,
  hasGuests: params.has("guests"),
  hasRooms: params.has("rooms"),
});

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
