import {
  roomCategories,
  roomFilterContent,
  rooms,
} from "@/app/data/roomsPageData";
import { getLargestPartySize, getRoomsLeft } from "@/app/lib/roomAvailability";
import {
  hasDateSearch,
  resolveLocation,
  type RoomSearch,
} from "@/app/rooms/_lib/roomSearch";

export type Room = (typeof rooms)[number];

/** A price box's value; "" while the guest has cleared the field. */
export type PriceInput = number | "";

export const PRICE_STEP = 100;
export const MIN_ROOM_PRICE = Math.min(...rooms.map((room) => room.price));
export const MAX_ROOM_PRICE = Math.max(...rooms.map((room) => room.price));
export const MAX_GUESTS = Math.max(...rooms.map((room) => room.guests));

/** What the rooms page's own filters (tabs, location, panel) are set to. */
export type RoomFilterValues = {
  category: string;
  location: string;
  minPrice: PriceInput;
  maxPrice: PriceInput;
  minRating: number;
  minGuests: number;
};

const { allCategories, allLocations, ratingOptions } = roomFilterContent;

/** Where the filters start: everything, in the searched destination if any. */
export const getDefaultFilters = (destination: string): RoomFilterValues => ({
  category: allCategories,
  location: destination || allLocations,
  minPrice: MIN_ROOM_PRICE,
  maxPrice: MAX_ROOM_PRICE,
  minRating: 0,
  minGuests: 1,
});

// URL query names of the filters, e.g. /rooms?category=Suites&rating=4.5
const FILTER_PARAMS = {
  category: "category",
  location: "location",
  minPrice: "minPrice",
  maxPrice: "maxPrice",
  minRating: "rating",
  minGuests: "minGuests",
} as const satisfies Record<keyof RoomFilterValues, string>;

type ParamsLike = Pick<URLSearchParams, "get">;

// A number from the URL, or null when missing or not a number
const readNumber = (params: ParamsLike, name: string) => {
  const value = params.get(name);
  if (value === null || value.trim() === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
};

/**
 * The filters saved in the URL (so a refresh or a shared link keeps them).
 * Unknown or out-of-range values fall back to the defaults.
 */
export const parseRoomFilters = (
  params: ParamsLike,
  destination: string,
): RoomFilterValues => {
  const defaults = getDefaultFilters(destination);

  const category = params.get(FILTER_PARAMS.category);
  const location = params.get(FILTER_PARAMS.location);
  const minPrice = readNumber(params, FILTER_PARAMS.minPrice);
  const maxPrice = readNumber(params, FILTER_PARAMS.maxPrice);
  const minRating = readNumber(params, FILTER_PARAMS.minRating);
  const minGuests = readNumber(params, FILTER_PARAMS.minGuests);

  return {
    category:
      category && roomCategories.includes(category)
        ? category
        : defaults.category,
    location:
      location === allLocations
        ? allLocations
        : resolveLocation(location) || defaults.location,
    minPrice:
      minPrice !== null && minPrice >= 0 ? Math.round(minPrice) : defaults.minPrice,
    maxPrice:
      maxPrice !== null && maxPrice >= 0 ? Math.round(maxPrice) : defaults.maxPrice,
    minRating: ratingOptions.some((option) => option.value === minRating)
      ? (minRating as number)
      : defaults.minRating,
    minGuests:
      minGuests !== null
        ? Math.min(MAX_GUESTS, Math.max(1, Math.floor(minGuests)))
        : defaults.minGuests,
  };
};

/**
 * Writes the filters into `params`: changed ones are set, the rest are
 * removed so an untouched page keeps a clean URL.
 */
export const writeRoomFilters = (
  params: URLSearchParams,
  values: RoomFilterValues,
  destination: string,
) => {
  const defaults = getDefaultFilters(destination);

  for (const key of Object.keys(FILTER_PARAMS) as (keyof RoomFilterValues)[]) {
    const value = values[key];

    if (value === "" || value === defaults[key]) {
      params.delete(FILTER_PARAMS[key]);
    } else {
      params.set(FILTER_PARAMS[key], String(value));
    }
  }
};

/**
 * A minimum above the maximum can never match, so it's flagged instead of
 * filtered on. Returns the message to show, or "" when the range is fine.
 */
export const getPriceRangeError = (min: PriceInput, max: PriceInput) => {
  const { errors } = roomFilterContent;

  if ((min !== "" && min < 0) || (max !== "" && max < 0)) {
    return errors.negativePrice;
  }
  if (min !== "" && max !== "" && min > max) return errors.invertedRange;

  return "";
};

/** Number on the "Filters" button: price ends, rating and guests changed. */
export const countActiveFilters = (values: RoomFilterValues) =>
  Number(values.minPrice === "" || values.minPrice > MIN_ROOM_PRICE) +
  Number(values.maxPrice === "" || values.maxPrice < MAX_ROOM_PRICE) +
  Number(values.minRating > 0) +
  Number(values.minGuests > 1);

type FilterRoomsOptions = {
  values: RoomFilterValues;
  /** Price is ignored while the range is invalid (the panel shows why). */
  priceRangeError: string;
  /**
   * The home-page search. Its dates and party always apply (the room links
   * carry them on); its destination is only where the location filter
   * starts, so the guest can still look at other locations.
   */
  search: RoomSearch;
  getRating: (roomId: number) => number;
  /**
   * False on the server and during hydration, when stored bookings can't
   * be read yet: the searched-dates filter waits for them, so both renders
   * list the same rooms.
   */
  bookingsLoaded: boolean;
};

export const filterRooms = ({
  values,
  priceRangeError,
  search,
  getRating,
  bookingsLoaded,
}: FilterRoomsOptions): Room[] => {
  const { category, location, minPrice, maxPrice, minRating, minGuests } =
    values;

  // Free rooms for the searched dates; the full inventory until known
  const checksDates = hasDateSearch(search) && bookingsLoaded;
  const getFreeRooms = (room: Room) =>
    checksDates
      ? getRoomsLeft(room.id, search.checkIn, search.checkOut)
      : room.totalRooms;

  // A room suits the searched party when it, plus the biggest other free
  // rooms at the same hotel (one per extra room searched), sleeps everyone.
  // The same rule as the home search, so every room it promised is listed.
  const fitsSearchedParty = (room: Room) => {
    if (!search.hasGuests) return true;

    const otherRooms = rooms
      .filter((other) => other.id !== room.id && other.location === room.location)
      .map((other) => ({ guests: other.guests, roomsLeft: getFreeRooms(other) }));

    return (
      room.guests + getLargestPartySize(otherRooms, search.roomCount - 1) >=
      search.guests
    );
  };

  return rooms.filter((room) => {
    const matchesCategory =
      category === allCategories || room.category === category;

    const matchesLocation =
      location === allLocations || room.location === location;

    const matchesPrice =
      priceRangeError !== "" ||
      ((minPrice === "" || room.price >= minPrice) &&
        (maxPrice === "" || room.price <= maxPrice));

    const matchesRating = getRating(room.id) >= minRating;
    const matchesGuests = room.guests >= minGuests;

    // Home-page search
    const matchesSearchedGuests = fitsSearchedParty(room);
    const matchesSearchedDates = !checksDates || getFreeRooms(room) > 0;

    return (
      matchesCategory &&
      matchesLocation &&
      matchesPrice &&
      matchesRating &&
      matchesGuests &&
      matchesSearchedGuests &&
      matchesSearchedDates
    );
  });
};
