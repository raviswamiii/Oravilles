import type { Ref } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { roomFilterContent as text } from "@/app/data/roomsPageData";
import { CURRENCY } from "@/app/components/Currency";
import BottomSheet from "@/app/components/ui/BottomSheet";
import type { RoomFiltersState } from "@/app/rooms/_components/useRoomFilters";
import { PriceField, RatingOptions } from "@/app/rooms/_components/FilterControls";

export const SHEET_MIN_PRICE_ID = "mobile-min-room-price";
const SHEET_ERROR_ID = "mobile-price-range-error";

const CARD_CLASS =
  "rounded-2xl border border-[var(--border)] bg-[var(--background)]/60 p-4";
const HEADING_CLASS =
  "text-xs font-semibold uppercase tracking-widest text-[var(--foreground)]/60";

type RoomFiltersSheetProps = {
  open: boolean;
  onClose: () => void;
  filters: RoomFiltersState;
  onApply: () => void;
  /** Lets the toolbar tell clicks inside the sheet from clicks outside. */
  panelRef?: Ref<HTMLDivElement>;
};

/**
 * "Refine your stay" bottom sheet below xl: the same filters as the
 * inline panel in stacked cards, with Reset / Apply Filters pinned at the
 * bottom. Stateless (the toolbar owns `open`).
 */
export default function RoomFiltersSheet({
  open,
  onClose,
  filters,
  onApply,
  panelRef,
}: RoomFiltersSheetProps) {
  const { priceRangeError, minGuests, limits, stepGuests } = filters;

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      label={text.panelLabel}
      title={text.sheetTitle}
      description={text.sheetDescription}
      closeLabel={text.sheetClose}
      className="xl:hidden"
      panelRef={panelRef}
      footer={
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={filters.reset}
            className="flex flex-1 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--background)] py-4 text-sm font-semibold text-[var(--foreground)]/70 transition hover:border-[var(--primary)]"
          >
            {text.sheetReset}
          </button>

          <button
            type="button"
            onClick={onApply}
            className="flex flex-[1.5] items-center justify-center gap-2 rounded-2xl bg-[var(--primary)] py-4 text-sm font-semibold text-[var(--on-primary)] shadow-lg transition hover:brightness-90 active:scale-[0.98]"
          >
            {text.sheetApply}
            <ArrowUpRight size={16} />
          </button>
        </div>
      }
    >
      {/* PRICE RANGE */}
      <div className={`mb-3 ${CARD_CLASS}`}>
        <div className="mb-4 flex items-center justify-between">
          <p className={HEADING_CLASS}>{text.priceHeading}</p>

          <span className="rounded-md bg-[var(--surface)] px-2 py-1 text-[10px] font-medium text-[var(--foreground)]/50">
            {CURRENCY.code}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <PriceField
            filters={filters}
            bound="min"
            variant="sheet"
            inputId={SHEET_MIN_PRICE_ID}
            errorId={SHEET_ERROR_ID}
          />
          <PriceField
            filters={filters}
            bound="max"
            variant="sheet"
            inputId="mobile-max-room-price"
            errorId={SHEET_ERROR_ID}
          />
        </div>

        {priceRangeError && (
          <p
            id={SHEET_ERROR_ID}
            role="alert"
            className="mt-3 text-xs text-red-500"
          >
            {priceRangeError}
          </p>
        )}
      </div>

      {/* GUEST RATING */}
      <div className={`mb-3 ${CARD_CLASS}`}>
        <p className={`mb-3 ${HEADING_CLASS}`}>{text.ratingHeading}</p>
        <RatingOptions filters={filters} variant="sheet" />
      </div>

      {/* GUESTS */}
      <div className={CARD_CLASS}>
        <p className={`mb-3 ${HEADING_CLASS}`}>{text.guestsHeading}</p>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-[var(--foreground)]">
              {text.minGuestsLabel}
            </p>
            <p className="text-[11px] text-[var(--foreground)]/55">
              {text.minGuestsHint}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => stepGuests(-1)}
              disabled={limits.guestsAtFloor}
              aria-label={text.decreaseGuests}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--primary)] text-[var(--primary)] transition hover:bg-[var(--primary)]/10 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Minus size={14} />
            </button>

            <span className="w-4 text-center text-sm font-semibold tabular-nums text-[var(--foreground)]">
              {minGuests}
            </span>

            <button
              type="button"
              onClick={() => stepGuests(1)}
              disabled={limits.guestsAtCeiling}
              aria-label={text.increaseGuests}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--on-primary)] transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>
    </BottomSheet>
  );
}
