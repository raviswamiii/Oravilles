"use client";

import { useEffect, useRef, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { roomFilterContent as text } from "@/app/data/roomsPageData";
import { useEscapeKey } from "@/app/hooks/useEscapeKey";
import type { RoomFiltersState } from "@/app/rooms/_components/useRoomFilters";
import CategoryTabs from "@/app/rooms/_components/CategoryTabs";
import LocationFilter from "@/app/rooms/_components/LocationFilter";
import RoomFiltersBar, {
  BAR_MIN_PRICE_ID,
} from "@/app/rooms/_components/RoomFiltersBar";
import RoomFiltersSheet, {
  SHEET_MIN_PRICE_ID,
} from "@/app/rooms/_components/RoomFiltersSheet";

/**
 * Row above the room grid: category tabs, location menu and the
 * "Filters" button, which opens the inline panel (xl) or the bottom
 * sheet (smaller screens).
 *
 * State: whether the filter panel is open. Closes on Esc, on Apply, on
 * opening the location menu and on a click outside the panel/sheet.
 */
export default function RoomCollectionToolbar({
  filters,
}: {
  filters: RoomFiltersState;
}) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);

  const closeFilters = () => setIsFilterOpen(false);
  useEscapeKey(isFilterOpen, closeFilters);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      const isInside =
        barRef.current?.contains(target) ||
        sheetRef.current?.contains(target) ||
        target.closest("[data-filter-trigger]");

      if (!isInside) setIsFilterOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // An invalid price range keeps the panel open with the cursor on it
  const applyFilters = (minPriceInputId: string) => {
    if (filters.priceRangeError) {
      document.getElementById(minPriceInputId)?.focus();
      return;
    }

    filters.markApplied();
    closeFilters();
  };

  return (
    <div className="relative mt-10 border-b border-[var(--border)] pb-5 sm:mt-12">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <CategoryTabs
          active={filters.category}
          onSelect={filters.selectCategory}
        />

        <div className="flex w-full flex-1 gap-3 lg:w-auto lg:flex-none">
          <LocationFilter
            value={filters.location}
            onSelect={filters.selectLocation}
            onToggle={closeFilters}
          />

          {/* Price, Rating & Guest Filter */}
          <div className="flex w-full flex-1 gap-3 lg:w-auto lg:flex-none">
            <div className="w-full flex-1 lg:flex-none">
              <button
                type="button"
                data-filter-trigger
                onClick={() => setIsFilterOpen(true)}
                className="flex h-[48px] w-full shrink-0 items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-medium text-[var(--foreground)] transition-all duration-300 hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                <SlidersHorizontal size={15} />
                {text.filtersButton}
                {filters.activeFilterCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--primary)] px-1 text-[10px] text-[var(--on-primary)]">
                    {filters.activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          <RoomFiltersBar
            open={isFilterOpen}
            filters={filters}
            onApply={() => applyFilters(BAR_MIN_PRICE_ID)}
            panelRef={barRef}
          />

          <RoomFiltersSheet
            open={isFilterOpen}
            onClose={closeFilters}
            filters={filters}
            onApply={() => applyFilters(SHEET_MIN_PRICE_ID)}
            panelRef={sheetRef}
          />
        </div>
      </div>
    </div>
  );
}
