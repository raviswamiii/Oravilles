"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import {
  addMonths,
  formatStayDate,
  getMonthCells,
  parseMonth,
  toISODate,
  toMonthKey,
} from "@/app/lib/stayDates";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";

const { dates: copy } = detailedRoomPageContent.booking;

export type DateField = "checkIn" | "checkOut";

type StayDatePanelProps = {
  /** Which date this panel picks. */
  field: DateField;
  checkIn: string;
  checkOut: string;
  /** The visitor's local date ("YYYY-MM-DD"). */
  today: string;
  onPick: (date: string) => void;
  onClose: () => void;
};

const NAV_BUTTON =
  "flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]";

/**
 * Dropdown calendar for ONE end of the stay (unlike the home page's
 * StayCalendar, which picks a whole range in one go): the date being
 * edited is highlighted, the nights in between are tinted.
 *
 * Rules: check-in can be today or later; check-out must be after
 * check-in. The month can't go back past the earliest pickable month.
 * Owns the month being viewed, starting on the edited date's month;
 * remount it (key on `field`) when switching fields.
 */
export default function StayDatePanel({
  field,
  checkIn,
  checkOut,
  today,
  onPick,
  onClose,
}: StayDatePanelProps) {
  const fieldCopy = copy[field];
  const pickedDate = field === "checkIn" ? checkIn : checkOut;
  const earliestDate = field === "checkIn" ? today : checkIn;

  const [viewedMonth, setViewedMonth] = useState(() =>
    parseMonth(pickedDate || today),
  );

  if (!viewedMonth) return null;

  const isAtEarliestMonth =
    !earliestDate || toMonthKey(viewedMonth) <= earliestDate.slice(0, 7);

  const isUnavailable = (date: string) =>
    field === "checkIn" ? date < today : date <= checkIn;

  return (
    <div className="absolute left-0 right-0 top-full z-40 mt-3 rounded-[22px] border border-[var(--border)] bg-[var(--background)] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.14)] sm:p-6">
      {/* CALENDAR HEADER */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className={`${cormorant.className} text-2xl`}>
            {fieldCopy.panelTitle}
          </p>

          <p className="mt-1 text-[10px] text-[var(--muted)]">
            {fieldCopy.panelSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={copy.closeCalendar}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] transition hover:bg-[var(--surface)]"
        >
          <X size={14} />
        </button>
      </div>

      {/* MONTH NAVIGATION */}
      <div className="mb-5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setViewedMonth(addMonths(viewedMonth, -1))}
          disabled={isAtEarliestMonth}
          aria-label={copy.previousMonth}
          className={`${NAV_BUTTON} disabled:cursor-not-allowed disabled:opacity-30`}
        >
          <ChevronLeft size={16} />
        </button>

        <p className="text-xs font-medium">
          {viewedMonth.toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric",
          })}
        </p>

        <button
          type="button"
          onClick={() => setViewedMonth(addMonths(viewedMonth, 1))}
          aria-label={copy.nextMonth}
          className={NAV_BUTTON}
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* WEEKDAYS */}
      <div className="mb-3 grid grid-cols-7 text-center">
        {copy.weekdays.map((weekday) => (
          <span
            key={weekday}
            className="py-2 text-[9px] font-medium uppercase tracking-wider text-[var(--muted)]"
          >
            {weekday}
          </span>
        ))}
      </div>

      {/* CALENDAR DAYS */}
      <div className="grid grid-cols-7 gap-y-1">
        {getMonthCells(viewedMonth).map((day, index) => {
          if (!day) return <div key={`empty-${index}`} />;

          const date = toISODate(
            new Date(viewedMonth.getFullYear(), viewedMonth.getMonth(), day),
          );
          const isPicked = date === pickedDate;
          const isBetween = date > checkIn && date < checkOut;
          const isDisabled = isUnavailable(date);

          return (
            <button
              key={date}
              type="button"
              disabled={isDisabled}
              onClick={() => onPick(date)}
              // Screen readers hear the full date and which one is chosen
              aria-label={formatStayDate(date)}
              aria-pressed={isPicked}
              className={`relative mx-auto flex h-10 w-10 items-center justify-center rounded-full text-[11px] transition-all duration-200 ${
                isPicked
                  ? "bg-[var(--foreground)] font-medium text-[var(--background)]"
                  : isBetween
                    ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                    : isDisabled
                      ? "cursor-not-allowed text-[var(--muted)]/30"
                      : "hover:bg-[var(--primary)]/10 hover:text-[var(--primary)]"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* CALENDAR FOOTER */}
      <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-5">
        <p className="text-[10px] text-[var(--muted)]">{fieldCopy.footer}</p>

        <button
          type="button"
          onClick={onClose}
          className="text-[9px] uppercase tracking-[0.16em] text-[var(--primary)]"
        >
          {copy.done}
        </button>
      </div>
    </div>
  );
}
