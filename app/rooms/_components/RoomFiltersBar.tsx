import type { Ref } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { roomFilterContent as text } from "@/app/data/roomsPageData";
import { CURRENCY } from "@/app/components/Currency";
import type { RoomFiltersState } from "@/app/rooms/_components/useRoomFilters";
import { PriceField, RatingOptions } from "@/app/rooms/_components/FilterControls";

export const BAR_MIN_PRICE_ID = "min-room-price";
const BAR_ERROR_ID = "price-range-error";

const HEADING_CLASS =
  "text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]/65";

type RoomFiltersBarProps = {
  open: boolean;
  filters: RoomFiltersState;
  onApply: () => void;
  /** Lets the toolbar tell clicks inside the panel from clicks outside. */
  panelRef?: Ref<HTMLDivElement>;
};

/**
 * Inline filter panel for xl screens: grows sideways over the toolbar with
 * price range, guest rating, guests and Reset/Apply. Always mounted so it
 * can animate; stateless (the toolbar owns `open`).
 */
export default function RoomFiltersBar({
  open,
  filters,
  onApply,
  panelRef,
}: RoomFiltersBarProps) {
  const { priceRangeError, minGuests, limits, stepGuests } = filters;

  return (
    <div
      ref={panelRef}
      className={`hidden xl:block absolute left-0 right-0 top-[-35px] z-30 w-full origin-right overflow-hidden transition-transform duration-500 ease-in-out ${
        open ? "scale-x-100" : "scale-x-0"
      }`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={text.panelLabel}
        onClick={(event) => event.stopPropagation()}
        className="flex w-full flex-col gap-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] px-5 py-3 sm:px-6 lg:flex-row lg:px-4 lg:py-3"
      >
        {/* PRICE RANGE */}
        <div className="flex min-w-0 flex-[1.5] flex-col gap-2 pr-6 py-1 lg:py-0 border-r border-[var(--border)]">
          <div className="flex items-center justify-between">
            <p className={HEADING_CLASS}>{text.priceHeading}</p>

            <span className="rounded-md bg-[var(--surface)] px-2 py-1 text-[10px] font-medium text-[var(--foreground)]/50">
              {CURRENCY.code}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <PriceField
              filters={filters}
              bound="min"
              variant="bar"
              inputId={BAR_MIN_PRICE_ID}
              errorId={BAR_ERROR_ID}
            />
            <PriceField
              filters={filters}
              bound="max"
              variant="bar"
              inputId="max-room-price"
              errorId={BAR_ERROR_ID}
            />
          </div>

          {priceRangeError && (
            <p
              id={BAR_ERROR_ID}
              role="alert"
              className="text-[11px] text-red-500"
            >
              {priceRangeError}
            </p>
          )}
        </div>

        {/* GUEST RATING */}
        <div className="flex shrink-0 flex-col gap-1 pr-6 border-r border-[var(--border)]">
          <p className={HEADING_CLASS}>{text.ratingHeading}</p>
          <RatingOptions filters={filters} variant="bar" />
        </div>

        {/* GUESTS */}
        <div className="flex shrink-0 flex-col gap-4 pr-6 border-r border-[var(--border)]">
          <p className={HEADING_CLASS}>{text.guestsHeading}</p>

          <div className="flex h-11 w-fit items-center gap-3 rounded-lg border border-[var(--border)] px-2">
            <button
              type="button"
              onClick={() => stepGuests(-1)}
              disabled={limits.guestsAtFloor}
              aria-label={text.decreaseGuests}
              className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--foreground)]/60 transition-colors hover:bg-[var(--surface)] hover:text-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Minus size={14} />
            </button>

            <span className="min-w-5 text-center text-sm font-semibold tabular-nums text-[var(--foreground)]">
              {minGuests}
            </span>

            <button
              type="button"
              onClick={() => stepGuests(1)}
              disabled={limits.guestsAtCeiling}
              aria-label={text.increaseGuests}
              className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--foreground)]/60 transition-colors hover:bg-[var(--surface)] hover:text-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex shrink-0 items-center justify-between gap-3 py-2 lg:flex-col lg:items-stretch lg:gap-2 lg:py-0">
          <button
            type="button"
            onClick={filters.reset}
            className="flex h-10 items-center justify-center whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--background)] px-5 text-xs font-semibold text-[var(--foreground)]/65 transition-all duration-300 hover:border-[var(--primary)]/40 hover:bg-[var(--surface)] hover:text-[var(--primary)]"
          >
            {text.reset}
          </button>

          <button
            type="button"
            onClick={onApply}
            className="group flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[var(--primary)] px-5 text-xs font-semibold text-[var(--on-primary)] transition-all duration-300 hover:brightness-110"
          >
            {text.apply}
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
