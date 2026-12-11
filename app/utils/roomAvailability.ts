import { rooms } from "@/app/data/roomsPageData";

// A booked or selected stay of one room type. Check-out day is not a night.
export type RoomStay = {
  roomId: number | string;
  checkIn: string;
  checkOut: string;
  rooms?: number;
};

export const BOOKING_REQUESTS_KEY = "hotelBookingRequests";

const toLocalDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;

// Every night of a stay, e.g. 14 → 17 Dec gives 14, 15 and 16 Dec
const getStayNights = (checkIn: string, checkOut: string) => {
  const nights: string[] = [];
  const day = new Date(`${checkIn}T12:00:00`);
  const end = new Date(`${checkOut}T12:00:00`);

  while (day < end && nights.length < 366) {
    nights.push(toLocalDate(day));
    day.setDate(day.getDate() + 1);
  }

  return nights;
};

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

  // The busiest night decides how many rooms are left for the whole stay
  const busiestNight = Math.max(
    ...getStayNights(checkIn, checkOut).map((night) =>
      overlapping
        .filter((stay) => stay.checkIn <= night && night < stay.checkOut)
        .reduce((total, stay) => total + (Number(stay.rooms) || 1), 0),
    ),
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
