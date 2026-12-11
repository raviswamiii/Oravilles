/**
 * The room page's view of the cart (see app/lib/cart.ts for storage).
 *
 * The cart may hold this room only once per set of nights: a stay whose
 * dates overlap one already in the cart replaces it instead of being added
 * next to it, so the cart can never double-book the room.
 */

import { readCart, saveCart } from "@/app/lib/cart";
import type { Stay, StayDates } from "@/app/rooms/[id]/_lib/stayRules";

/** The cart fields these checks read. */
type CartStay = StayDates & {
  roomId: number | string;
  rooms?: number;
  adults: number;
  children: number;
};

/** What the cart already holds for this room on the chosen dates. */
export type CartMatch = "none" | "same" | "overlap";

/** The room fields a cart item stores. */
export type CartRoom = {
  id: number;
  name: string;
  image: string;
  location: string;
  price: number;
};

const overlaps = (roomId: number, dates: StayDates, item: CartStay) =>
  String(item.roomId) === String(roomId) &&
  dates.checkIn < item.checkOut &&
  dates.checkOut > item.checkIn;

/**
 * "same": exactly this stay (dates, rooms and guests) is in the cart.
 * "overlap": a different stay of this room overlaps these dates, so adding
 * would replace it. "none": nothing in the way.
 */
export const getCartMatch = (roomId: number, stay: Stay): CartMatch => {
  try {
    const overlapping = readCart<CartStay>().filter((item) =>
      overlaps(roomId, stay, item),
    );

    if (overlapping.length === 0) return "none";

    const [item] = overlapping;
    const isSameStay =
      overlapping.length === 1 &&
      item.checkIn === stay.checkIn &&
      item.checkOut === stay.checkOut &&
      (Number(item.rooms) || 1) === stay.rooms &&
      item.adults === stay.adults &&
      item.children === stay.children;

    return isSameStay ? "same" : "overlap";
  } catch {
    return "none";
  }
};

/**
 * Puts the stay in the signed-in visitor's cart, replacing any overlapping
 * stay of the same room. Returns what happened for the status message.
 */
export const addStayToCart = (
  room: CartRoom,
  stay: Stay,
  pricing: { nights: number; totalPrice: number },
): "added" | "updated" | "failed" => {
  try {
    const existingCart = readCart<CartStay>();
    const otherItems = existingCart.filter(
      (item) => !overlaps(room.id, stay, item),
    );

    const cartItem = {
      id: `CART-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      roomId: room.id,
      roomName: room.name,
      image: room.image,
      location: room.location,
      pricePerNight: room.price,
      checkIn: stay.checkIn,
      checkOut: stay.checkOut,
      adults: stay.adults,
      children: stay.children,
      guests: stay.adults + stay.children,
      rooms: stay.rooms,
      nights: pricing.nights,
      totalPrice: pricing.totalPrice,
    };

    // saveCart refuses when nobody is signed in
    if (!saveCart([...otherItems, cartItem])) return "failed";

    return otherItems.length !== existingCart.length ? "updated" : "added";
  } catch {
    return "failed";
  }
};
