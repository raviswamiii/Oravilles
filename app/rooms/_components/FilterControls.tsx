import { Star } from "lucide-react";
import { roomFilterContent as text } from "@/app/data/roomsPageData";
import { CURRENCY } from "@/app/components/Currency";
import { MIN_ROOM_PRICE } from "@/app/rooms/_lib/roomFilters";
import type { RoomFiltersState } from "@/app/rooms/_components/useRoomFilters";

/**
 * Filter controls shared by the inline panel ("bar", xl and up) and the
 * phone sheet ("sheet"). Both edit the same state; only spacing differs.
 * Stateless.
 */
export type FilterVariant = "bar" | "sheet";

const PRICE_STYLES = {
  bar: {
    box: "flex h-11 justify-between items-center rounded-lg",
    text: "",
    stepper: "p-0.3",
    button: "transition-all duration-200",
  },
  sheet: {
    box: "flex h-12 min-w-0 items-center justify-between rounded-xl",
    text: "min-w-0 flex-1",
    stepper: "ml-2 p-0.5",
    button: "transition-all",
  },
} as const;

type PriceFieldProps = {
  filters: RoomFiltersState;
  /** Which end of the range this box edits. */
  bound: "min" | "max";
  variant: FilterVariant;
  inputId: string;
  /** Id of the shared range error message. */
  errorId: string;
};

/** One price box: label, currency, number input and a −/+ stepper. */
export function PriceField({
  filters,
  bound,
  variant,
  inputId,
  errorId,
}: PriceFieldProps) {
  const styles = PRICE_STYLES[variant];
  const { priceRangeError, limits } = filters;
  const isMin = bound === "min";

  const value = isMin ? filters.minPrice : filters.maxPrice;
  const setValue = isMin ? filters.setMinPrice : filters.setMaxPrice;
  const step = isMin ? filters.stepMinPrice : filters.stepMaxPrice;

  // Native bounds kept as before: only the min boxes and the bar's max box
  const inputBounds = isMin
    ? { min: MIN_ROOM_PRICE, max: filters.maxPrice }
    : variant === "bar"
      ? { min: 0 }
      : {};

  const stateClass = priceRangeError
    ? "border-[var(--primary)] focus-within:border-[var(--primary)]"
    : "border-[var(--border)] focus-within:border-[var(--primary)]/60";

  const buttonClass = `flex h-7 w-7 items-center justify-center rounded-md text-sm font-medium text-[var(--foreground)]/55 ${styles.button} hover:bg-[var(--background)] hover:text-[var(--primary)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-25`;

  return (
    <div
      className={`${styles.box} border bg-[var(--background)] pl-3 pr-2 transition-colors ${stateClass}`}
    >
      <div className={styles.text || undefined}>
        <label
          htmlFor={inputId}
          className="mb-0.5 block text-[9px] leading-tight text-[var(--foreground)]/45"
        >
          {isMin ? text.minPriceLabel : text.maxPriceLabel}
        </label>

        <div className="flex items-center gap-1">
          <span className="text-sm font-semibold text-[var(--foreground)]">
            {CURRENCY.symbol}
          </span>

          <input
            id={inputId}
            type="number"
            {...inputBounds}
            step={100}
            value={value}
            onChange={(event) =>
              setValue(event.target.value === "" ? "" : Number(event.target.value))
            }
            className="w-full min-w-0 bg-transparent text-sm font-semibold tabular-nums text-[var(--foreground)] outline-none appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            aria-label={isMin ? text.minPriceLabel : text.maxPriceLabel}
            aria-invalid={Boolean(priceRangeError)}
            aria-describedby={priceRangeError ? errorId : undefined}
          />
        </div>
      </div>

      <div
        className={`${styles.stepper} flex shrink-0 items-center gap-0.5 rounded-lg border border-[var(--border)] bg-[var(--surface)]`}
      >
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={isMin ? limits.minPriceAtFloor : limits.maxPriceAtMin}
          className={buttonClass}
          aria-label={isMin ? text.decreaseMinPrice : text.decreaseMaxPrice}
        >
          −
        </button>

        <div className="h-4 w-px bg-[var(--border)]" />

        <button
          type="button"
          onClick={() => step(1)}
          disabled={isMin ? limits.minPriceAtMax : limits.maxPriceAtCeiling}
          className={buttonClass}
          aria-label={isMin ? text.increaseMinPrice : text.increaseMaxPrice}
        >
          +
        </button>
      </div>
    </div>
  );
}

type RatingOptionsProps = {
  filters: RoomFiltersState;
  variant: FilterVariant;
};

/** "Any / 4.0+ / 4.5+" minimum guest rating buttons. */
export function RatingOptions({ filters, variant }: RatingOptionsProps) {
  const { minRating, setMinRating } = filters;

  return (
    <div
      className={
        variant === "bar"
          ? "flex h-full items-center gap-2"
          : "flex flex-wrap gap-2"
      }
    >
      {text.ratingOptions.map((rating) => {
        const isActive = minRating === rating.value;

        return (
          <button
            key={rating.value}
            type="button"
            onClick={() => setMinRating(rating.value)}
            className={`flex h-11 items-center gap-1.5 rounded-lg border ${
              variant === "bar" ? "px-3" : "px-4"
            } text-xs transition-all duration-200 ${
              isActive
                ? "border-[var(--primary)]/30 bg-[var(--primary)]/10 font-semibold text-[var(--primary)]"
                : "border-[var(--border)] bg-transparent text-[var(--foreground)]/60 hover:border-[var(--primary)]/40 hover:text-[var(--primary)]"
            }`}
          >
            {rating.value !== 0 && (
              <Star size={12} fill={isActive ? "currentColor" : "none"} />
            )}
            {rating.label}
          </button>
        );
      })}
    </div>
  );
}
