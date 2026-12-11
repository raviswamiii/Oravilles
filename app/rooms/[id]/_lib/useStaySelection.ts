"use client";

import { useMemo, useState } from "react";
import { useToday } from "@/app/hooks/useToday";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import {
  addDays,
  getSearchedStay,
  type BookableRoom,
  type Party,
  type Stay,
  type StayDates,
} from "@/app/rooms/[id]/_lib/stayRules";

type SearchParamsLike = { get: (name: string) => string | null };

/**
 * The stay chosen in the booking card.
 *
 * Until the visitor changes something, the stay is derived from the
 * search (URL query) and today's date, so it needs no effect to "load"
 * and follows `today` once the browser knows it. The visitor's own picks
 * are kept separately and win from then on. Remount the caller (key it on
 * the query) to start again from a new search.
 */
export function useStaySelection(
  room: BookableRoom,
  search: SearchParamsLike | null,
) {
  const today = useToday();
  const { guests, totalRooms } = room;

  const searched = useMemo(
    () => getSearchedStay(search, { guests, totalRooms }, today),
    [search, guests, totalRooms, today],
  );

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
    searchFitNote: searched.wasCut
      ? detailedRoomPageContent.booking.availability.searchDoesNotFit
      : "",
  };
}
