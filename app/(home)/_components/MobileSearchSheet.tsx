"use client";

import FormMessage from "@/app/components/ui/FormMessage";
import { useState } from "react";
import { CalendarDays, MapPin, Search } from "lucide-react";
import { formatStayDate } from "@/app/lib/stayDates";
import { homeSearchData } from "@/app/data/homePageData";
import BottomSheet from "@/app/components/ui/BottomSheet";
import StayCalendar from "@/app/components/ui/StayCalendar";
import { DESTINATIONS, type StaySearch } from "@/app/(home)/_lib/staySearch";
import GuestCounters from "@/app/(home)/_components/GuestCounters";

type MobileSearchSheetProps = {
  open: boolean;
  onClose: () => void;
  search: StaySearch;
  onChange: (patch: Partial<StaySearch>) => void;
  error: string;
  onClearError: () => void;
  today: string;
  onSubmit: () => void;
  maxRooms: number;
  roomsLimitNote: string;
};

const text = homeSearchData.sheet;
const CALENDAR_ID = "mobile-stay-calendar";
const CARD = "rounded-2xl border border-[var(--border)] bg-[var(--background)]/60 p-4";
const CARD_HEADING =
  "mb-3 block text-xs font-semibold tracking-widest text-[var(--foreground)]/60";

/**
 * Phone/tablet search sheet: destination (free text + chips), an inline
 * stay calendar and guest steppers, with a pinned "Search Stays" button.
 *
 * Unlike the desktop dropdowns there is no draft: every change writes
 * straight to the search, because the sheet has its own Search button.
 * Owns only whether the inline calendar is unfolded.
 */
export default function MobileSearchSheet({
  open,
  onClose,
  search,
  onChange,
  error,
  onClearError,
  today,
  onSubmit,
  maxRooms,
  roomsLimitNote,
}: MobileSearchSheetProps) {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const query = search.destination.trim().toLowerCase();
  const matchingDestinations = DESTINATIONS.filter((place) =>
    place.toLowerCase().includes(query),
  );

  const setDestination = (destination: string) => {
    onChange({ destination });
    onClearError();
  };

  const dateFields = [
    { label: homeSearchData.dates.checkIn, value: search.checkIn },
    { label: homeSearchData.dates.checkOut, value: search.checkOut },
  ];

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      label={text.label}
      title={text.title}
      description={text.description}
      closeLabel={text.closeLabel}
      className="lg:hidden"
      footer={
        <button
          type="button"
          onClick={onSubmit}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--primary)] py-4 text-sm font-semibold text-[var(--on-primary)] shadow-lg transition hover:brightness-90 active:scale-[0.98]"
        >
          <Search size={19} />
          {text.submit}
        </button>
      }
    >
      {/* Destination */}
      <div className={`mb-3 ${CARD}`}>
        <label htmlFor="mobile-destination" className={CARD_HEADING}>
          {text.destinationHeading}
        </label>

        <div className="flex items-center gap-3">
          <MapPin className="shrink-0 text-[var(--primary)]" size={20} />

          <input
            id="mobile-destination"
            type="text"
            value={search.destination}
            onChange={(event) => setDestination(event.target.value)}
            placeholder={text.destinationPlaceholder}
            className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--foreground)]/45 outline-none"
          />
        </div>

        <div className="mt-4">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-[var(--foreground)]/45">
            {search.destination
              ? text.matchingDestinations
              : text.availableDestinations}
          </p>

          <div className="flex flex-wrap gap-2">
            {matchingDestinations.map((place) => (
              <button
                key={place}
                type="button"
                aria-pressed={search.destination === place}
                onClick={() => setDestination(place)}
                className={`rounded-full border px-3 py-2 text-xs transition ${
                  search.destination === place
                    ? "border-[var(--primary)] bg-[var(--primary)]/15 text-[var(--primary)]"
                    : "border-[var(--border)] bg-[var(--surface)]/70 text-[var(--foreground)]/75 hover:border-[var(--primary)]"
                }`}
              >
                {place}
              </button>
            ))}

            {matchingDestinations.length === 0 && (
              <p className="py-2 text-xs text-[var(--foreground)]/45">
                {text.noMatches}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Dates: the shared calendar instead of the browser's date input */}
      <div className={`mb-3 ${CARD}`}>
        <p className="mb-3 text-xs font-semibold tracking-widest text-[var(--foreground)]/60">
          {text.stayHeading}
        </p>

        <div className="grid grid-cols-2 gap-3">
          {dateFields.map((field) => (
            <button
              key={field.label}
              type="button"
              aria-expanded={isCalendarOpen}
              aria-controls={CALENDAR_ID}
              onClick={() => setIsCalendarOpen((isOpen) => !isOpen)}
              className={`min-w-0 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                isCalendarOpen
                  ? "border-[var(--primary)]/40 bg-[var(--primary)]/5"
                  : "border-[var(--border)] hover:border-[var(--primary)]/40"
              }`}
            >
              <span className="block text-xs text-[var(--foreground)]/60">
                {field.label}
              </span>
              <span className="mt-1 flex items-center gap-2">
                <CalendarDays
                  size={15}
                  className="shrink-0 text-[var(--primary)]"
                />
                <span
                  className={`truncate text-xs ${
                    field.value
                      ? "font-semibold text-[var(--foreground)]"
                      : "text-[var(--foreground)]/45"
                  }`}
                >
                  {field.value ? formatStayDate(field.value) : text.emptyDate}
                </span>
              </span>
            </button>
          ))}
        </div>

        {/* Remounts on every unfold, so it reopens on the check-in month */}
        {isCalendarOpen && (
          <StayCalendar
            id={CALENDAR_ID}
            className="mt-4"
            checkIn={search.checkIn}
            checkOut={search.checkOut}
            minDate={today}
            onSelect={(range) => {
              onChange(range);
              onClearError();
              // Fold the calendar away once the stay is complete
              if (range.checkOut) setIsCalendarOpen(false);
            }}
            onClear={() => onChange({ checkIn: "", checkOut: "" })}
          />
        )}
      </div>

      {/* Guests */}
      <div className={CARD}>
        <p className={CARD_HEADING}>{text.guestsHeading}</p>

        <GuestCounters
          guests={search}
          onChange={onChange}
          maxRooms={maxRooms}
          roomsLimitNote={roomsLimitNote}
        />
      </div>

      {error && (
        <FormMessage variant="box" className="mt-3">
          {error}
        </FormMessage>
      )}
    </BottomSheet>
  );
}
