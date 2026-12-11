"use client";

import { useSearchParams } from "next/navigation";
import { parseRoomSearch } from "@/app/rooms/_lib/roomSearch";
import RoomCollection from "@/app/rooms/_components/RoomCollection";

/**
 * Reads the home-page search from the URL (?destination=&checkIn=&…) and
 * hands it to the room collection. Reading search params suspends while
 * the page is prerendered, so render this inside <Suspense>.
 */
export default function RoomCollectionFromUrl() {
  const searchParams = useSearchParams();

  return <RoomCollection search={parseRoomSearch(searchParams)} />;
}
