"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, MapPin } from "lucide-react";
import { roomLocations } from "@/app/data/roomsPageData";
import { useEscapeKey } from "@/app/hooks/useEscapeKey";

type LocationFilterProps = {
  value: string;
  onSelect: (location: string) => void;
  /** Called before the menu toggles (the toolbar closes the filter panel). */
  onToggle: () => void;
};

/**
 * Location dropdown ("All Locations", "Italy", …).
 * State: whether the menu is open; it closes on Esc, on a pick and on a
 * click anywhere outside it.
 */
export default function LocationFilter({
  value,
  onSelect,
  onToggle,
}: LocationFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEscapeKey(isOpen, () => setIsOpen(false));

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative min-w-0 flex-1 lg:flex-none">
      <button
        type="button"
        onClick={() => {
          onToggle();
          setIsOpen((prev) => !prev);
        }}
        className="flex h-[48px] w-full items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 transition-all duration-300 hover:border-[var(--primary)] lg:min-w-[190px]"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <MapPin size={16} className="shrink-0 text-[var(--primary)]" />

          <span className="truncate text-xs font-medium text-[var(--foreground)]">
            {value}
          </span>
        </span>

        <ChevronDown
          size={15}
          className={`shrink-0 text-[var(--foreground)]/55 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-30 mt-2 w-full min-w-[190px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-xl">
          {roomLocations.map((location) => (
            <button
              key={location}
              type="button"
              onClick={() => {
                onSelect(location);
                setIsOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-xs transition-colors ${
                value === location
                  ? "bg-[var(--primary)]/10 font-semibold text-[var(--primary)]"
                  : "text-[var(--foreground)]/70 hover:bg-[var(--background)]"
              }`}
            >
              {location}

              {value === location && (
                <Check size={14} className="text-[var(--primary)]" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
