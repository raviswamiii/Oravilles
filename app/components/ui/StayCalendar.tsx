"use client";

import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  addMonths,
  formatStayDate,
  getMonthCells,
  parseMonth,
  toISODate,
  toMonthKey,
} from "@/app/lib/stayDates";

/** A check-in/check-out pair as "YYYY-MM-DD" strings ("" = not chosen). */
export type StayRange = { checkIn: string; checkOut: string };

export type StayCalendarLabels = {
  previousMonth: string;
  nextMonth: string;
  clear: string;
  /** Shown between the arrows when more than one month is displayed. */
  title: string;
  /** Footer hints, shown when no `footerAction` is passed. */
  pickCheckIn: string;
  pickCheckOut: string;
};

export type StayCalendarProps = StayRange & {
  /** Earliest selectable day, usually today. "" (not known yet) disables every day. */
  minDate: string;
  /** Called with the new range after a day is clicked. */
  onSelect: (range: StayRange) => void;
  /** Called by the "Clear dates" button. */
  onClear: () => void;
  /** Months side by side. One month shows its name between the arrows. */
  monthsShown?: 1 | 2;
  /** `compact` fits a dropdown, `comfortable` gives larger touch targets. */
  size?: "compact" | "comfortable";
  /** Right side of the footer (e.g. an Apply button). Defaults to a hint. */
  footerAction?: ReactNode;
  id?: string;
  className?: string;
  labels?: Partial<StayCalendarLabels>;
};

const DEFAULT_LABELS: StayCalendarLabels = {
  previousMonth: "Previous month",
  nextMonth: "Next month",
  clear: "Clear dates",
  title: "Select your dates",
  pickCheckIn: "Pick your check-in date",
  pickCheckOut: "Now pick your check-out date",
};

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const SIZE_STYLES = {
  compact: {
    navButton: "h-8 w-8",
    navText: "text-xs font-semibold tracking-wide",
    weekday: "text-[9px]",
    days: "gap-y-0.5",
    day: "relative mx-auto flex aspect-square w-full max-w-7 items-center justify-center rounded-full text-[11px] transition-all duration-200",
    footer: "gap-3",
  },
  comfortable: {
    navButton: "h-9 w-9",
    navText: "text-sm font-semibold",
    weekday: "text-[10px]",
    days: "gap-y-1",
    day: "mx-auto flex h-10 w-full max-w-10 items-center justify-center rounded-full text-xs transition-colors duration-200",
    footer: "",
  },
} as const;

const NAV_BUTTON =
  "flex items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]";

const formatMonthName = (month: Date) =>
  month.toLocaleDateString("en-US", { month: "long", year: "numeric" });

/**
 * Range rules for a click: the first click (or any click once a range is
 * complete) starts a new stay; a click on or before check-in moves
 * check-in; a later click sets check-out.
 */
export const getNextStayRange = (
  { checkIn, checkOut }: StayRange,
  date: string,
): StayRange =>
  !checkIn || checkOut || date <= checkIn
    ? { checkIn: date, checkOut: "" }
    : { checkIn, checkOut: date };

/**
 * Check-in/check-out range calendar with month navigation, a "Clear dates"
 * footer and accessible day buttons (`aria-pressed`, full-date labels).
 *
 * Owns only the month being viewed: it opens on the check-in month (or
 * `minDate`'s month) and cannot go back past `minDate`'s month. The range
 * itself is controlled through `checkIn`/`checkOut` + `onSelect`.
 */
export default function StayCalendar({
  checkIn,
  checkOut,
  minDate,
  onSelect,
  onClear,
  monthsShown = 1,
  size = "comfortable",
  footerAction,
  id,
  className,
  labels: labelOverrides,
}: StayCalendarProps) {
  const labels = { ...DEFAULT_LABELS, ...labelOverrides };
  const styles = SIZE_STYLES[size];

  // Fixed when the calendar opens, so picking a day in the second month
  // does not shift the view. Derived from strings only (no clock reads),
  // which keeps server and client renders identical.
  const [viewedMonth, setViewedMonth] = useState(() =>
    parseMonth(checkIn || minDate),
  );
  const firstMonth = viewedMonth ?? parseMonth(minDate);

  if (!firstMonth) return null;

  const isAtEarliestMonth =
    !minDate || toMonthKey(firstMonth) <= minDate.slice(0, 7);

  const renderMonth = (month: Date) => (
    <>
      <div className="mb-1 grid grid-cols-7">
        {WEEKDAYS.map((weekday) => (
          <span
            key={weekday}
            className={`py-1 text-center ${styles.weekday} font-semibold text-[var(--foreground)]/40`}
          >
            {weekday}
          </span>
        ))}
      </div>

      <div className={`grid grid-cols-7 ${styles.days}`}>
        {getMonthCells(month).map((day, index) => {
          if (!day) return <div key={`empty-${index}`} />;

          const date = toISODate(
            new Date(month.getFullYear(), month.getMonth(), day),
          );
          const isPast = date < minDate;
          const isSelected = date === checkIn || date === checkOut;
          const isBetween =
            !!checkIn && !!checkOut && date > checkIn && date < checkOut;

          return (
            <button
              key={date}
              type="button"
              disabled={isPast || !minDate}
              aria-pressed={isSelected}
              aria-label={formatStayDate(date)}
              onClick={() =>
                onSelect(getNextStayRange({ checkIn, checkOut }, date))
              }
              className={`${styles.day} ${
                isSelected
                  ? "bg-[var(--primary)] font-semibold text-[var(--on-primary)] shadow-md"
                  : isBetween
                    ? "rounded-none bg-[var(--primary)]/15 text-[var(--primary)]"
                    : isPast
                      ? "cursor-not-allowed text-[var(--foreground)]/20"
                      : "text-[var(--foreground)] hover:bg-[var(--primary)]/10 hover:text-[var(--primary)]"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </>
  );

  const hint = !checkIn
    ? labels.pickCheckIn
    : !checkOut
      ? labels.pickCheckOut
      : "";

  return (
    <div id={id} className={className}>
      {/* Month navigation */}
      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setViewedMonth(addMonths(firstMonth, -1))}
          aria-label={labels.previousMonth}
          disabled={isAtEarliestMonth}
          className={`${NAV_BUTTON} ${styles.navButton} disabled:opacity-30`}
        >
          <ChevronLeft size={16} />
        </button>

        <p className={styles.navText}>
          {monthsShown === 1 ? formatMonthName(firstMonth) : labels.title}
        </p>

        <button
          type="button"
          onClick={() => setViewedMonth(addMonths(firstMonth, 1))}
          aria-label={labels.nextMonth}
          className={`${NAV_BUTTON} ${styles.navButton}`}
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {monthsShown === 1 ? (
        renderMonth(firstMonth)
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {Array.from({ length: monthsShown }, (_, offset) => {
            const month = addMonths(firstMonth, offset);

            return (
              <div key={offset} className="min-w-0">
                <h4 className="mb-1 text-center text-xs font-semibold">
                  {formatMonthName(month)}
                </h4>
                {renderMonth(month)}
              </div>
            );
          })}
        </div>
      )}

      {/* Footer */}
      <div
        className={`mt-3 flex items-center justify-between ${styles.footer} border-t border-[var(--border)] pt-3`}
      >
        <button
          type="button"
          onClick={onClear}
          className="text-xs font-medium text-[var(--foreground)]/55 transition hover:text-[var(--primary)]"
        >
          {labels.clear}
        </button>

        {footerAction ?? (
          <p className="text-[11px] text-[var(--foreground)]/50">{hint}</p>
        )}
      </div>
    </div>
  );
}
