/**
 * Date helpers for stay searches.
 *
 * Stay dates travel around the app as local "YYYY-MM-DD" strings (query
 * params, availability checks, storage). Strings in that format sort the
 * same way as the dates they represent, so range checks can compare them
 * directly ("2026-12-10" < "2026-12-12").
 */

/** A local Date -> "YYYY-MM-DD" (no UTC shift, unlike toISOString). */
export const toISODate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

/** "YYYY-MM-DD" -> the first day of that month, or null for "". */
export const parseMonth = (isoDate: string): Date | null => {
  if (!isoDate) return null;

  const [year, month] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, 1);
};

/** First day of the month `count` months after `month` (negative goes back). */
export const addMonths = (month: Date, count: number): Date =>
  new Date(month.getFullYear(), month.getMonth() + count, 1);

/** Date -> "YYYY-MM", comparable with `isoDate.slice(0, 7)`. */
export const toMonthKey = (month: Date): string =>
  toISODate(month).slice(0, 7);

/** "2026-12-10" -> "10 Dec 2026", the display format used across the site. */
export const formatStayDate = (isoDate: string): string =>
  // Midday avoids the date slipping a day in far-off time zones
  new Date(`${isoDate}T12:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

/**
 * Cells for a Sunday-first month grid: `null` for the blanks before the
 * 1st, then the day numbers.
 */
export const getMonthCells = (month: Date): (number | null)[] => {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();

  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const totalDays = new Date(year, monthIndex + 1, 0).getDate();

  return [
    ...Array<number | null>(firstWeekday).fill(null),
    ...Array.from({ length: totalDays }, (_, index) => index + 1),
  ];
};
