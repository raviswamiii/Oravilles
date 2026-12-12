"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { useToday } from "@/app/hooks/useToday";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import {
  readCartSnapshot,
  subscribeToCart,
  type CartItem,
} from "@/app/lib/cart";
import {
  addDays,
  getSearchedStay,
  type BookableRoom,
  type Party,
  type Stay,
  type StayDates,
} from "@/app/rooms/[id]/_lib/stayRules";

type SearchParamsLike = { get: (name: string) => string | null };

type SelectionRoom = BookableRoom & { id: number; location: string };

const { availability } = detailedRoomPageContent.booking;

const NOTHING_PLACED: Party = { adults: 0, children: 0, rooms: 0 };
const readNoCart = () => "[]";

/**
 * The part of the search's party already in the cart: other rooms at the
 * same location for exactly the searched dates.
 */
const getPlacedParty = (
  cartJson: string,
  room: SelectionRoom,
  dates: StayDates,
): Party => {
  let items: CartItem[] = [];
  try {
    const parsed = JSON.parse(cartJson);
    if (Array.isArray(parsed)) items = parsed;
  } catch {
    return NOTHING_PLACED;
  }

  return items
    .filter(
      (item) =>
        String(item.roomId) !== String(room.id) &&
        item.location === room.location &&
        item.checkIn === dates.checkIn &&
        item.checkOut === dates.checkOut,
    )
    .reduce<Party>(
      (party, item) => ({
        adults: party.adults + (Number(item.adults) || 0),
        children: party.children + (Number(item.children) || 0),
        rooms: party.rooms + (Number(item.rooms) || 1),
      }),
      NOTHING_PLACED,
    );
};

/**
 * The stay chosen in the booking card.
 *
 * Until the visitor changes something, the stay is derived from the
 * search (URL query), today's date and the rooms of the same search
 * already in the cart, so it needs no effect to "load". The visitor's own
 * picks are kept separately and win from then on. Remount the caller (key
 * it on the query) to start again from a new search.
 */
export function useStaySelection(
  room: SelectionRoom,
  search: SearchParamsLike | null,
) {
  const today = useToday();
  const { guests, totalRooms } = room;

  // Only needed for a search over several rooms
  const cartJson = useSyncExternalStore(
    subscribeToCart,
    readCartSnapshot,
    readNoCart,
  );

  const searched = useMemo(() => {
    const plain = getSearchedStay(search, { guests, totalRooms }, today);
    const placed = getPlacedParty(
      cartJson,
      { id: room.id, location: room.location, guests, totalRooms },
      plain.stay,
    );

    return placed.rooms > 0
      ? getSearchedStay(search, { guests, totalRooms }, today, placed)
      : plain;
  }, [search, guests, totalRooms, today, cartJson, room.id, room.location]);

  const [chosenDates, setChosenDates] = useState<StayDates | null>(null);
  const [chosenParty, setChosenParty] = useState<Party | null>(null);

  const stay: Stay = {
    ...searched.stay,
    ...chosenDates,
    ...chosenParty,
  };

  return {
    today,
    stay,

    // A check-in on or after check-out moves check-out to the next day
    setCheckIn: (checkIn: string) =>
      setChosenDates({
        checkIn,
        checkOut:
          checkIn >= stay.checkOut ? addDays(checkIn, 1) : stay.checkOut,
      }),

    setCheckOut: (checkOut: string) =>
      setChosenDates({ checkIn: stay.checkIn, checkOut }),

    updateParty: (changes: Partial<Party>) =>
      setChosenParty({
        adults: stay.adults,
        children: stay.children,
        rooms: stay.rooms,
        ...changes,
      }),

    // Stays until a new search, even after the visitor edits the party
    searchFitNote: [
      searched.datesReplaced && !chosenDates ? availability.datesReplaced : "",
      searched.wasCut ? availability.searchDoesNotFit : "",
    ]
      .filter(Boolean)
      .join(" "),
  };
}
