import type { Ref } from "react";
import { MapPin } from "lucide-react";
import { homeSearchData } from "@/app/data/homePageData";
import { DESTINATIONS } from "@/app/(home)/_lib/staySearch";
import SearchFieldTrigger from "@/app/(home)/_components/SearchFieldTrigger";

type DestinationPickerProps = {
  value: string;
  open: boolean;
  onToggle: () => void;
  onSelect: (destination: string) => void;
  popoverRef: Ref<HTMLDivElement>;
};

const text = homeSearchData.destination;

/**
 * Desktop "Choose Destination" column and its dropdown list. Stateless:
 * the search bar owns which dropdown is open and the chosen destination.
 */
export default function DestinationPicker({
  value,
  open,
  onToggle,
  onSelect,
  popoverRef,
}: DestinationPickerProps) {
  return (
    <div className="relative w-full border-r border-[var(--border)]/60">
      <SearchFieldTrigger
        icon={MapPin}
        label={text.label}
        value={value || text.placeholder}
        expanded={open}
        onClick={onToggle}
      />

      {open && (
        <div
          ref={popoverRef}
          className="fixed left-1/2 top-15 sm:top-17 z-[100] w-[calc(100%-2rem)] max-w-72 -translate-x-1/2 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 text-left shadow-xl md:absolute md:left-1/2 md:bottom-full md:top-auto md:mb-6 md:w-64 md:-translate-x-1/2"
        >
          <p className="px-3 pb-2 pt-1 text-[11px] font-semibold tracking-widest text-[var(--foreground)]/55">
            {text.popularHeading}
          </p>

          {DESTINATIONS.map((place) => {
            const isSelected = value === place;

            return (
              <button
                key={place}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(place)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition-colors ${
                  isSelected
                    ? "bg-[var(--primary)]/15 text-[var(--primary)]"
                    : "text-[var(--foreground)] hover:bg-[var(--background)] hover:text-[var(--primary)]"
                }`}
              >
                <MapPin size={16} className="shrink-0 text-[var(--primary)]" />

                <span className="flex-1">{place}</span>

                {isSelected && (
                  <span className="text-[var(--primary)]" aria-hidden="true">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
