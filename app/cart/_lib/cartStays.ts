import { cartPageContent } from "@/app/data/cartData";
import type { CartItem } from "@/app/lib/cart";
import { getCurrentUser } from "@/app/lib/auth";
import {
  BOOKING_REQUESTS_KEY,
  getRoomInventory,
  getRoomsLeft,
} from "@/app/lib/roomAvailability";
import type { GuestDetails } from "@/app/cart/_lib/guestDetails";

const { stayIssues: issueText } = cartPageContent;

/**
 * Parses the raw stored cart. Stays saved before multi-room booking have
 * no room count: that was always 1.
 */
export const parseCartItems = (raw: string): CartItem[] => {
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? (parsed as CartItem[]).map((item) => ({
          ...item,
          rooms: Number(item.rooms) || 1,
        }))
      : [];
  } catch {
    return [];
  }
};

export const getSubtotal = (items: CartItem[]) =>
  items.reduce((total, item) => total + Number(item.totalPrice || 0), 0);

export const getTotalRooms = (items: CartItem[]) =>
  items.reduce((total, item) => total + Number(item.rooms || 0), 0);

/** Opens the room page with this stay filled in, so it can be changed there. */
export const getEditStayHref = (item: CartItem) =>
  `/rooms/${item.roomId}?${new URLSearchParams({
    checkIn: item.checkIn,
    checkOut: item.checkOut,
    adults: String(item.adults),
    children: String(item.children),
    rooms: String(item.rooms),
  }).toString()}`;

/** Why a stay can't be booked as it is, or "" when it can. */
export const getStayIssue = (
  item: CartItem,
  cartItems: CartItem[],
  today: string,
) => {
  if (getRoomInventory(item.roomId) === 0) return issueText.roomRemoved;

  if (item.checkIn < today) return issueText.datesPassed;

  // Other stays of the same room in this cart share its rooms
  const otherStays = cartItems.filter(
    (other) =>
      other.id !== item.id && String(other.roomId) === String(item.roomId),
  );
  const roomsLeft = getRoomsLeft(
    item.roomId,
    item.checkIn,
    item.checkOut,
    otherStays,
  );

  if (roomsLeft === 0) return issueText.fullyBooked;
  if (item.rooms > roomsLeft) return issueText.fewRoomsLeft(roomsLeft);

  return "";
};

/** Issue per cart item id ("" = bookable). Empty while `today` is unknown. */
export const getStayIssues = (items: CartItem[], today: string) =>
  Object.fromEntries(
    items.map((item) => [
      item.id,
      today ? getStayIssue(item, items, today) : "",
    ]),
  ) as Record<string, string>;

/**
 * Appends a "Pending" booking request for these stays. There is no backend
 * yet, so requests live in localStorage, where the availability checks and
 * the bookings page read them. Throws if the stored list is unreadable.
 */
export const saveBookingRequest = (items: CartItem[], guest: GuestDetails) => {
  const saved = localStorage.getItem(BOOKING_REQUESTS_KEY);
  const existingRequests: unknown = saved ? JSON.parse(saved) : [];

  if (!Array.isArray(existingRequests)) {
    throw new Error("Invalid booking request data");
  }

  const bookingRequest = {
    id: `BOOKING-${Date.now()}`,
    userEmail: getCurrentUser()?.email ?? "",
    guest,
    items,
    subtotal: getSubtotal(items),
    totalRooms: getTotalRooms(items),
    submittedAt: new Date().toISOString(),
    status: "Pending",
  };

  localStorage.setItem(
    BOOKING_REQUESTS_KEY,
    JSON.stringify([...existingRequests, bookingRequest]),
  );
};
