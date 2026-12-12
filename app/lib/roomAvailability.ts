import { rooms } from "@/app/data/roomsPageData";

// A booked or selected stay of one room type. Check-out day is not a night.
export type RoomStay = {
  roomId: number | string;
  checkIn: string;
  checkOut: string;
  rooms?: number;
};

export const BOOKING_REQUESTS_KEY = "hotelBookingRequests";

// Rooms already reserved by booking requests sent from this browser.
// There is no backend yet, so this is the only booking record we have.
const readBookedStays = (): RoomStay[] => {
  if (typeof window === "undefined") return [];

  try {
    const saved = JSON.parse(
      localStorage.getItem(BOOKING_REQUESTS_KEY) || "[]",
    );
    if (!Array.isArray(saved)) return [];

    // Cancelled bookings no longer hold their rooms
    return saved.flatMap((request) =>
      Array.isArray(request?.items) && request?.status !== "Cancelled"
        ? (request.items as RoomStay[])
        : [],
    );
  } catch {
    return [];
  }
};

export const getRoomInventory = (roomId: number | string) =>
  rooms.find((room) => String(room.id) === String(roomId))?.totalRooms ?? 0;

// How many rooms of this type are still free on every night of the stay.
// `extraStays` adds stays that aren't booked yet, such as other cart items.
export const getRoomsLeft = (
  roomId: number | string,
  checkIn: string,
  checkOut: string,
  extraStays: RoomStay[] = [],
) => {
  const inventory = getRoomInventory(roomId);
  if (!checkIn || !checkOut || checkIn >= checkOut) return inventory;

  const overlapping = [...readBookedStays(), ...extraStays].filter(
    (stay) =>
      String(stay.roomId) === String(roomId) &&
      checkIn < stay.checkOut &&
      checkOut > stay.checkIn,
  );

  if (overlapping.length === 0) return inventory;

  // The busiest night decides how many rooms are left for the whole stay.
  // A night only gets busier where an overlapping stay begins (or where
  // ours does), so those nights are enough to check, however long the stay.
  const busiestNight = Math.max(
    ...overlapping.map((booked) => {
      const night = booked.checkIn > checkIn ? booked.checkIn : checkIn;

      return overlapping
        .filter((stay) => stay.checkIn <= night && night < stay.checkOut)
        .reduce((total, stay) => total + (Number(stay.rooms) || 1), 0);
    }),
  );

  return Math.max(0, inventory - busiestNight);
};

// Most guests that `roomCount` rooms can sleep, filling the biggest rooms first
export const getLargestPartySize = (
  roomTypes: { guests: number; roomsLeft: number }[],
  roomCount: number,
) => {
  let roomsToFill = roomCount;
  let guests = 0;

  for (const type of [...roomTypes].sort((a, b) => b.guests - a.guests)) {
    const taken = Math.min(type.roomsLeft, roomsToFill);
    guests += taken * type.guests;
    roomsToFill -= taken;
    if (roomsToFill === 0) break;
  }

  return guests;
};
