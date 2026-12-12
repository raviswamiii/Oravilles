"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useToday } from "@/app/hooks/useToday";
import { homeSearchData } from "@/app/data/homePageData";
import {
  INITIAL_SEARCH,
  MAX_ROOMS,
  getRoomsSearchHref,
  validateStaySearch,
  type StaySearch,
} from "@/app/(home)/_lib/staySearch";
import SearchBar from "@/app/(home)/_components/SearchBar";
import MobileSearchSheet from "@/app/(home)/_components/MobileSearchSheet";

const roomsLimitNote = homeSearchData.guests.roomsLimit(MAX_ROOMS);

// The search lives in memory only: it survives going to the rooms page and
// back (client navigation keeps this module loaded), but a refresh or a new
// tab starts again from the empty defaults.
const SEARCH_CHANGED_EVENT = "homeSearchChanged";
let currentSearch: StaySearch = INITIAL_SEARCH;

const subscribeToSearch = (onChange: () => void) => {
  window.addEventListener(SEARCH_CHANGED_EVENT, onChange);
  return () => window.removeEventListener(SEARCH_CHANGED_EVENT, onChange);
};

const readSearch = () => currentSearch;
const readInitialSearch = () => INITIAL_SEARCH;

const saveSearch = (search: StaySearch) => {
  currentSearch = search;
  window.dispatchEvent(new Event(SEARCH_CHANGED_EVENT));
};

/**
 * The hero's stay search: the glass bar (desktop dropdowns) and the phone
 * sheet. Both edit the same search, so the state lives here: the search
 * values (kept in memory, see above), the validation error and
 * whether the sheet is open. A valid search goes to the rooms page with
 * the details in the URL.
 */
export default function HeroSearch() {
  const router = useRouter();
  const today = useToday();

  // The server and hydration renders use the empty defaults
  const saved = useSyncExternalStore(
    subscribeToSearch,
    readSearch,
    readInitialSearch,
  );

  // Saved dates that have already started are dropped once today is known
  const search: StaySearch =
    today && saved.checkIn && saved.checkIn < today
      ? { ...saved, checkIn: "", checkOut: "" }
      : saved;

  const [error, setError] = useState("");
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const updateSearch = useCallback(
    (patch: Partial<StaySearch>) =>
      saveSearch({ ...currentSearch, ...patch }),
    [],
  );

  const clearError = useCallback(() => setError(""), []);
  const closeSheet = useCallback(() => setIsSheetOpen(false), []);

  const submitSearch = () => {
    const message = validateStaySearch(search, today);
    setError(message);

    if (!message) router.push(getRoomsSearchHref(search));
  };

  return (
    <>
      <SearchBar
        search={search}
        onChange={updateSearch}
        error={error}
        onClearError={clearError}
        today={today}
        onSubmit={submitSearch}
        onOpenSheet={() => setIsSheetOpen(true)}
        isSheetOpen={isSheetOpen}
        maxRooms={MAX_ROOMS}
        roomsLimitNote={roomsLimitNote}
      />

      <MobileSearchSheet
        open={isSheetOpen}
        onClose={closeSheet}
        search={search}
        onChange={updateSearch}
        error={error}
        onClearError={clearError}
        today={today}
        onSubmit={submitSearch}
        maxRooms={MAX_ROOMS}
        roomsLimitNote={roomsLimitNote}
      />
    </>
  );
}
