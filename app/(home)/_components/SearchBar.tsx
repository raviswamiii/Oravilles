"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { useEscapeKey } from "@/app/hooks/useEscapeKey";
import { homeSearchData } from "@/app/data/homePageData";
import type { StaySearch } from "@/app/(home)/_lib/staySearch";
import DestinationPicker from "@/app/(home)/_components/DestinationPicker";
import DatesPicker from "@/app/(home)/_components/DatesPicker";
import GuestsPicker from "@/app/(home)/_components/GuestsPicker";
import SearchErrorPopover from "@/app/(home)/_components/SearchErrorPopover";

type Popover = "destination" | "dates" | "guests";

type SearchBarProps = {
  search: StaySearch;
  onChange: (patch: Partial<StaySearch>) => void;
  error: string;
  onClearError: () => void;
  today: string;
  onSubmit: () => void;
  /** Opens the phone search sheet (the bar's only control below lg). */
  onOpenSheet: () => void;
  isSheetOpen: boolean;
  /** Rooms cap for the guests dropdown and the note shown at the cap. */
  maxRooms: number;
  roomsLimitNote: string;
};

/**
 * The glass search bar overlapping the hero image. On desktop it shows the
 * destination / dates / guests dropdowns and the search button; below lg
 * it is a prompt with a button that opens the phone sheet.
 *
 * Owns which dropdown is open (at most one). Clicks outside the bar and
 * Escape close it.
 */
export default function SearchBar({
  search,
  onChange,
  error,
  onClearError,
  today,
  onSubmit,
  onOpenSheet,
  isSheetOpen,
  maxRooms,
  roomsLimitNote,
}: SearchBarProps) {
  const [openPopover, setOpenPopover] = useState<Popover | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const closePopover = () => setOpenPopover(null);

  const togglePopover = (popover: Popover) =>
    setOpenPopover((current) => (current === popover ? null : popover));

  useEffect(() => {
    const handleMouseDown = (event: MouseEvent) => {
      if (!barRef.current?.contains(event.target as Node)) {
        setOpenPopover(null);
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, []);

  useEscapeKey(openPopover !== null, closePopover);

  // On tablet/desktop the dropdowns open upwards from the bar. If one would
  // end up under the sticky header, scroll just enough to show it.
  useLayoutEffect(() => {
    const popover = popoverRef.current;
    if (!popover || window.innerWidth < 768) return;

    const headerBottom =
      document.querySelector("[data-site-header]")?.getBoundingClientRect()
        .bottom ?? 0;
    const hiddenBy = headerBottom + 12 - popover.getBoundingClientRect().top;

    if (hiddenBy <= 0) return;

    // Wait a frame: a smooth scroll started during the click gets cancelled
    const frame = requestAnimationFrame(() => {
      window.scrollBy({ top: -hiddenBy, behavior: "smooth" });
    });
    return () => cancelAnimationFrame(frame);
  }, [openPopover]);

  return (
    <div
      ref={barRef}
      className="booking-glass absolute -bottom-5 sm:-bottom-6 lg:-bottom-8 xl:-bottom-9 left-1/2 z-20 w-[80%] -translate-x-1/2 rounded-2xl lg:rounded-3xl bg-[rgb(var(--glass)/)] backdrop-blur-md lg:backdrop-blur-lg flex items-center p-1 sm:p-2 gap-2 border border-[rgb(var(--glass-border)/0.35)] shadow-lg transition-colors duration-500"
    >
      <p className="lg:hidden flex-1 whitespace-nowrap text-xs md:text-sm pl-4 text-[rgb(var(--glass-text)/0.85)]">
        {homeSearchData.mobilePrompt}
      </p>

      <DestinationPicker
        value={search.destination}
        open={openPopover === "destination"}
        onToggle={() => {
          togglePopover("destination");
          onClearError();
        }}
        onSelect={(destination) => {
          onChange({ destination });
          closePopover();
          onClearError();
        }}
        popoverRef={popoverRef}
      />

      <DatesPicker
        checkIn={search.checkIn}
        checkOut={search.checkOut}
        today={today}
        open={openPopover === "dates"}
        onToggle={() => {
          togglePopover("dates");
          onClearError();
        }}
        onEdit={(range) => {
          if (range.checkIn && range.checkOut) onChange(range);
          onClearError();
        }}
        onApply={(range) => {
          onChange(range);
          onClearError();
          closePopover();
        }}
        popoverRef={popoverRef}
      />

      <GuestsPicker
        guests={{
          adults: search.adults,
          children: search.children,
          rooms: search.rooms,
        }}
        open={openPopover === "guests"}
        onToggle={() => togglePopover("guests")}
        onChange={(guests) => {
          onChange(guests);
          onClearError();
        }}
        onDone={closePopover}
        popoverRef={popoverRef}
        maxRooms={maxRooms}
        roomsLimitNote={roomsLimitNote}
      />

      {error && (
        <SearchErrorPopover
          message={error}
          onDismiss={onClearError}
          dismissOnOutsideClick={!isSheetOpen}
        />
      )}

      {/* Desktop search button */}
      <button
        type="button"
        // Close any open dropdown so the "Almost there!" card isn't hidden
        onClick={() => {
          closePopover();
          onSubmit();
        }}
        aria-label={homeSearchData.searchButtonLabel}
        className="hidden lg:block bg-[var(--primary)] p-2 lg:p-3 xl:p-4 rounded-xl lg:rounded-2xl cursor-pointer transition hover:brightness-90"
      >
        <Search
          className="text-[var(--on-primary)] size-5 sm:size-7"
          aria-hidden="true"
        />
      </button>

      {/* Opens the search sheet on phones and tablets */}
      <button
        type="button"
        onClick={onOpenSheet}
        aria-label={homeSearchData.openSheetLabel}
        className="lg:hidden bg-[var(--primary)] p-2 lg:p-3 xl:p-4 rounded-xl lg:rounded-2xl cursor-pointer transition hover:brightness-90"
      >
        <ArrowUpRight
          className="text-[var(--on-primary)] size-4 md:size-5"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
