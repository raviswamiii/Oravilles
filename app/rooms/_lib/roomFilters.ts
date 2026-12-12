import { rooms, roomFilterContent } from "@/app/data/roomsPageData";
import { getRoomsLeft } from "@/app/lib/roomAvailability";
import { hasDateSearch, type RoomSearch } from "@/app/rooms/_lib/roomSearch";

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
  search: RoomSearch;
  /**
   * The home-page search only narrows the list until the guest uses the
   * rooms page's own filters; after that those filters alone apply.
   */
  ignoreSearch: boolean;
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
  ignoreSearch,
  getRating,
  bookingsLoaded,
}: FilterRoomsOptions): Room[] => {
  const { category, location, minPrice, maxPrice, minRating, minGuests } =
    values;
  const { allCategories, allLocations } = roomFilterContent;

  // Guests per room for the searched party, e.g. 5 guests in 2 rooms -> 3
  const guestsPerRoom = search.hasGuests
    ? Math.ceil(search.guests / search.roomCount)
    : 1;
  const datesSearched = hasDateSearch(search);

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
    const matchesSearchedGuests =
      ignoreSearch || !search.hasGuests || room.guests >= guestsPerRoom;

    const matchesSearchedDates =
      ignoreSearch ||
      !datesSearched ||
      !bookingsLoaded ||
      getRoomsLeft(room.id, search.checkIn, search.checkOut) > 0;

    const matchesSearchedDestination =
      ignoreSearch ||
      !search.destination ||
      room.location === search.destination;

    return (
      matchesCategory &&
      matchesLocation &&
      matchesPrice &&
      matchesRating &&
      matchesGuests &&
      matchesSearchedGuests &&
      matchesSearchedDates &&
      matchesSearchedDestination
    );
  });
};
