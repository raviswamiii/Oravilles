"use client";

import { useCallback, useState } from "react";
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

/**
 * The hero's stay search: the glass bar (desktop dropdowns) and the phone
 * sheet. Both edit the same search, so the state lives here: the search
 * values, the validation error and whether the sheet is open. A valid
 * search goes to the rooms page with the details in the URL.
 */
export default function HeroSearch() {
  const router = useRouter();
  const today = useToday();

  const [search, setSearch] = useState<StaySearch>(INITIAL_SEARCH);
  const [error, setError] = useState("");
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const updateSearch = useCallback(
    (patch: Partial<StaySearch>) =>
      setSearch((current) => ({ ...current, ...patch })),
    [],
  );

  const clearError = useCallback(() => setError(""), []);
  const closeSheet = useCallback(() => setIsSheetOpen(false), []);

  const submitSearch = () => {
    const message = validateStaySearch(search);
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
