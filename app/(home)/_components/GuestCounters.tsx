import { homeSearchData } from "@/app/data/homePageData";
import type { Guests } from "@/app/(home)/_lib/staySearch";

type GuestCountersProps = {
  guests: Guests;
  onChange: (guests: Guests) => void;
  /** Tighter spacing for the desktop dropdown. */
  compact?: boolean;
  /** Most rooms the stepper allows (MAX_ROOMS: all rooms across our hotels). */
  maxRooms?: number;
  /** Shown under the Rooms stepper once it reaches `maxRooms`. */
  roomsLimitNote?: string;
};

const { fields, decreaseLabel, increaseLabel } = homeSearchData.guests;

/**
 * − / + steppers for adults, children and rooms. Stateless.
 *
 * Each room needs at least one adult, so adults can't drop below the room
 * count and rooms can't rise above the adult count or the number of
 * rooms we have in total.
 */
export default function GuestCounters({
  guests,
  onChange,
  compact = false,
  maxRooms = Infinity,
  roomsLimitNote,
}: GuestCountersProps) {
  const counters = [
    { key: "adults", min: Math.max(1, guests.rooms), max: Infinity },
    { key: "children", min: 0, max: Infinity },
    { key: "rooms", min: 1, max: Math.min(guests.adults, maxRooms) },
  ] as const;

  return counters.map(({ key, min, max }) => {
    const value = guests[key];
    const { label, description } = fields[key];
    // Emit only the guest fields, even when `guests` is a wider object
    const setValue = (next: number) =>
      onChange({
        adults: guests.adults,
        children: guests.children,
        rooms: guests.rooms,
        [key]: next,
      });

    return (
      <div
        key={key}
        className="flex items-center justify-between border-b border-[var(--border)] py-3 last:border-0"
      >
        <div>
          <p className="text-sm font-medium text-[var(--foreground)]">
            {label}
          </p>
          <p className="text-[11px] text-[var(--foreground)]/55">
            {description}
          </p>
          {key === "rooms" && roomsLimitNote && value >= maxRooms && (
            <p
              role="status"
              className="mt-1 max-w-[170px] text-[11px] leading-snug text-[var(--primary)]"
            >
              {roomsLimitNote}
            </p>
          )}
        </div>

        <div className={`flex items-center ${compact ? "gap-3" : "gap-4"}`}>
          <button
            type="button"
            onClick={() => setValue(Math.max(min, value - 1))}
            disabled={value <= min}
            aria-label={decreaseLabel(label)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--primary)] text-[var(--primary)] transition hover:bg-[var(--primary)]/10 disabled:cursor-not-allowed disabled:opacity-30"
          >
            −
          </button>

          <span
            aria-live="polite"
            className={`${compact ? "w-5" : "w-4"} text-center text-sm font-semibold text-[var(--foreground)]`}
          >
            {value}
          </span>

          <button
            type="button"
            onClick={() => setValue(Math.min(max, value + 1))}
            disabled={value >= max}
            aria-label={increaseLabel(label)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--on-primary)] transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-30"
          >
            +
          </button>
        </div>
      </div>
    );
  });
}
