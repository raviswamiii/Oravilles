"use client";

import { useSearchParams } from "next/navigation";
import { getSearchKey, parseRoomSearch } from "@/app/rooms/_lib/roomSearch";
import { parseRoomFilters } from "@/app/rooms/_lib/roomFilters";
import RoomCollection from "@/app/rooms/_components/RoomCollection";

/**
 * Reads the home-page search and the saved filters from the URL
 * (?destination=&checkIn=&…&category=&rating=…) and hands them to the room
 * collection. A new search remounts the collection so its filters start
 * again; a filter change (written back to the URL) does not. Reading
 * search params suspends while the page is prerendered, so render this
 * inside <Suspense>.
 */
export default function RoomCollectionFromUrl() {
  const searchParams = useSearchParams();
  const search = parseRoomSearch(searchParams);

  return (
    <RoomCollection
      key={getSearchKey(search)}
      search={search}
      initialFilters={parseRoomFilters(searchParams, search.destination)}
    />
  );
}
