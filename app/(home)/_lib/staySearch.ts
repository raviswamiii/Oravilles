import { rooms } from "@/app/data/roomsPageData";
import { homeSearchData } from "@/app/data/homePageData";
import { getLargestPartySize, getRoomsLeft } from "@/app/lib/roomAvailability";
import { LOCATIONS, resolveLocation } from "@/app/rooms/_lib/roomSearch";

export type Guests = { adults: number; children: number; rooms: number };

/** Everything the home search collects. Dates are "YYYY-MM-DD" ("" = unset). */
export type StaySearch = Guests & {
  destination: string;
  checkIn: string;
  checkOut: string;
};

const { errors } = homeSearchData;

/** Bookable destinations (the rooms page's location filter minus "All Locations"). */
export const DESTINATIONS = LOCATIONS;

/** A typed destination as we list it (" italy " -> "Italy"), else as typed. */
const resolveDestination = (typed: string) =>
  resolveLocation(typed) || typed.trim();

export const INITIAL_SEARCH: StaySearch = {
  destination: "",
  checkIn: "",
  checkOut: "",
  adults: 2,
  children: 0,
  rooms: 1,
};

/** Every room at a destination's hotel, booked or not. */
const getHotelRoomCount = (destination: string) =>
  rooms
    .filter((room) => room.location === destination)
    .reduce((total, room) => total + room.totalRooms, 0);

/**
 * Most rooms the steppers allow: every room across all our hotels. Whether
 * the chosen destination has that many is checked when the visitor
 * searches, so they get a message instead of a silently capped stepper.
 */
export const MAX_ROOMS = Math.max(
  1,
  rooms.reduce((total, room) => total + room.totalRooms, 0),
);

/**
 * Checks a search against the form rules and the hotel's rooms. Returns
 * the message to show, or "" when the search can go ahead.
 *
 * The hotel is checked twice: first its full inventory (could it ever fit
 * this party?), then what is still free for the chosen dates, so the
 * message tells the visitor which of the two to change. `today` ("" until
 * the browser knows it) rejects a check-in that has already passed.
 */
export const validateStaySearch = (
  search: StaySearch,
  today: string,
): string => {
  const { checkIn, checkOut, adults, children } = search;
  const destination = resolveDestination(search.destination);
  const roomCount = search.rooms;

  if (!destination) return errors.missingDestination;

  const locationRooms = rooms.filter((room) => room.location === destination);
  if (locationRooms.length === 0) return errors.noListings(destination);

  // Too many rooms for this hotel: say so straight away, even before dates
  const hotelRoomCount = getHotelRoomCount(destination);
  if (hotelRoomCount < roomCount) {
    return errors.hotelTooSmall(destination, hotelRoomCount);
  }

  if (!checkIn || !checkOut) return errors.missingDates;
  if (checkIn >= checkOut) return errors.invalidRange;
  if (today && checkIn < today) return errors.pastCheckIn;
  if (adults < 1) return errors.noAdults;
  if (roomCount < 1) return errors.noRooms;

  const totalGuests = adults + children;
  const hotelPartySize = getLargestPartySize(
    locationRooms.map((room) => ({
      guests: room.guests,
      roomsLeft: room.totalRooms,
    })),
    roomCount,
  );

  if (hotelPartySize < totalGuests) {
    return errors.hotelTooFewBeds(destination, roomCount, hotelPartySize);
  }

  // What is still free for the chosen dates
  const roomsLeftByType = locationRooms.map((room) => ({
    guests: room.guests,
    roomsLeft: getRoomsLeft(room.id, checkIn, checkOut),
  }));
  const roomsLeft = roomsLeftByType.reduce(
    (total, type) => total + type.roomsLeft,
    0,
  );
  const availablePartySize = getLargestPartySize(roomsLeftByType, roomCount);

  if (roomsLeft < roomCount) {
    return errors.notEnoughLeft(destination, roomsLeft);
  }
  if (availablePartySize < totalGuests) {
    return errors.notEnoughBedsLeft(destination, roomCount, availablePartySize);
  }

  return "";
};

/** The rooms page URL that shows results for a (validated) search. */
export const getRoomsSearchHref = (search: StaySearch): string => {
  const params = new URLSearchParams({
    destination: resolveDestination(search.destination),
    checkIn: search.checkIn,
    checkOut: search.checkOut,
    adults: String(search.adults),
    children: String(search.children),
    guests: String(search.adults + search.children),
    rooms: String(search.rooms),
  });

  return `/rooms?${params.toString()}#room-collection`;
};
