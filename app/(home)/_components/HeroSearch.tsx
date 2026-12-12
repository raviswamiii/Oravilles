"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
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

// The search is kept for the browser tab, so a refresh or coming back from
// the rooms page finds it filled in. If sessionStorage is blocked it lives
// in memory until the page is closed.
const SEARCH_STORAGE_KEY = "hotel-home-search";
const SEARCH_SAVED_EVENT = "homeSearchSaved";
let unsavedSearch: string | null = null;

const subscribeToSavedSearch = (onChange: () => void) => {
  window.addEventListener(SEARCH_SAVED_EVENT, onChange);
  return () => window.removeEventListener(SEARCH_SAVED_EVENT, onChange);
};

const readSavedSearch = () => {
  try {
    return sessionStorage.getItem(SEARCH_STORAGE_KEY) ?? unsavedSearch;
  } catch {
    return unsavedSearch;
  }
};

const readNoSavedSearch = () => null;

// Stored JSON -> a search, field by field; anything odd keeps its default
const toSearch = (json: string | null): StaySearch => {
  let saved: Partial<Record<keyof StaySearch, unknown>> = {};
  try {
    const parsed = json ? JSON.parse(json) : null;
    if (parsed && typeof parsed === "object") saved = parsed;
  } catch {
    // Unreadable: start from the defaults
  }

  const text = (value: unknown, fallback: string) =>
    typeof value === "string" ? value : fallback;
  const count = (value: unknown, min: number, fallback: number) =>
    typeof value === "number" && Number.isFinite(value)
      ? Math.max(min, Math.floor(value))
      : fallback;

  return {
    destination: text(saved.destination, INITIAL_SEARCH.destination),
    checkIn: text(saved.checkIn, INITIAL_SEARCH.checkIn),
    checkOut: text(saved.checkOut, INITIAL_SEARCH.checkOut),
    adults: count(saved.adults, 1, INITIAL_SEARCH.adults),
    children: count(saved.children, 0, INITIAL_SEARCH.children),
    rooms: Math.min(MAX_ROOMS, count(saved.rooms, 1, INITIAL_SEARCH.rooms)),
  };
};

const saveSearch = (search: StaySearch) => {
  const json = JSON.stringify(search);
  unsavedSearch = json;
  try {
    sessionStorage.setItem(SEARCH_STORAGE_KEY, json);
  } catch {
    // Blocked storage: the in-memory copy above still works for this visit
  }
  window.dispatchEvent(new Event(SEARCH_SAVED_EVENT));
};

/**
 * The hero's stay search: the glass bar (desktop dropdowns) and the phone
 * sheet. Both edit the same search, so the state lives here: the search
 * values (kept in sessionStorage, see above), the validation error and
 * whether the sheet is open. A valid search goes to the rooms page with
 * the details in the URL.
 */
export default function HeroSearch() {
  const router = useRouter();
  const today = useToday();

  // The server and hydration renders use the defaults (no storage there)
  const savedJson = useSyncExternalStore(
    subscribeToSavedSearch,
    readSavedSearch,
    readNoSavedSearch,
  );
  const saved = useMemo(() => toSearch(savedJson), [savedJson]);

  // Saved dates that have already started are dropped once today is known
  const search: StaySearch =
    today && saved.checkIn && saved.checkIn < today
      ? { ...saved, checkIn: "", checkOut: "" }
      : saved;

  const [error, setError] = useState("");
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const updateSearch = useCallback(
    (patch: Partial<StaySearch>) =>
      saveSearch({ ...toSearch(readSavedSearch()), ...patch }),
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
