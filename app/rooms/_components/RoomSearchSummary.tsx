"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { clearHomeSearch } from "@/app/(home)/_lib/homeSearchStore";
import { roomSearchSummaryContent as text } from "@/app/data/roomsPageData";
import { formatStayDate } from "@/app/lib/stayDates";
import {
  hasAnySearch,
  hasDateSearch,
  type RoomSearch,
} from "@/app/rooms/_lib/roomSearch";

/**
 * The home-page search the list is narrowed by ("Italy · 10 Dec – 12 Dec ·
 * 3 guests · 2 rooms"), with links to change it on the home page or drop
 * it. Nothing is shown for plain browsing. Clearing also empties the home
 * bar, so going back there doesn't bring the old search back.
 */
export default function RoomSearchSummary({ search }: { search: RoomSearch }) {
  if (!hasAnySearch(search)) return null;

  const parts = [
    search.destination || text.anyDestination,
    hasDateSearch(search)
      ? `${formatStayDate(search.checkIn)} – ${formatStayDate(search.checkOut)}`
      : "",
    search.hasGuests ? text.guests(search.guests) : "",
    search.hasRooms ? text.rooms(search.roomCount) : "",
  ].filter(Boolean);

  return (
    <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <p className="flex min-w-0 items-start gap-2.5 text-xs leading-5 text-[var(--foreground)]/70 sm:items-center">
        <Search size={14} className="mt-0.5 shrink-0 text-[var(--primary)] sm:mt-0" />
        <span>
          <span className="font-semibold text-[var(--foreground)]">
            {text.label}
          </span>{" "}
          {parts.join(" · ")}
        </span>
      </p>

      <div className="flex shrink-0 items-center gap-4 text-xs font-semibold">
        <Link
          href="/"
          className="text-[var(--primary)] underline-offset-4 hover:underline"
        >
          {text.change}
        </Link>
        <Link
          href="/rooms#room-collection"
          onClick={clearHomeSearch}
          className="text-[var(--foreground)]/60 underline-offset-4 hover:text-[var(--foreground)] hover:underline"
        >
          {text.clear}
        </Link>
      </div>
    </div>
  );
}
