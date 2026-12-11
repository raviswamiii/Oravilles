"use client";

import { useState, type Ref } from "react";
import { Users } from "lucide-react";
import { homeSearchData } from "@/app/data/homePageData";
import type { Guests } from "@/app/(home)/_lib/staySearch";
import SearchFieldTrigger from "@/app/(home)/_components/SearchFieldTrigger";
import GuestCounters from "@/app/(home)/_components/GuestCounters";

type GuestsPickerProps = {
  guests: Guests;
  open: boolean;
  onToggle: () => void;
  onApply: (guests: Guests) => void;
  popoverRef: Ref<HTMLDivElement>;
};

const text = homeSearchData.guests;

/**
 * Desktop "Choose Occupancy" column and its dropdown. Like the dates
 * dropdown, it edits a draft that only "Apply" commits.
 */
export default function GuestsPicker({
  guests,
  open,
  onToggle,
  onApply,
  popoverRef,
}: GuestsPickerProps) {
  return (
    <div className="relative z-50 w-full">
      <SearchFieldTrigger
        icon={Users}
        label={text.label}
        value={text.summary(guests.adults + guests.children, guests.rooms)}
        emphasizeValue={false}
        expanded={open}
        onClick={onToggle}
      />

      {open && (
        <GuestsPopover
          initialGuests={guests}
          onApply={onApply}
          popoverRef={popoverRef}
        />
      )}
    </div>
  );
}

type GuestsPopoverProps = Pick<GuestsPickerProps, "onApply" | "popoverRef"> & {
  initialGuests: Guests;
};

/** Mounted only while open, so the draft starts from the applied guests each time. */
function GuestsPopover({
  initialGuests,
  onApply,
  popoverRef,
}: GuestsPopoverProps) {
  const [draft, setDraft] = useState(initialGuests);

  return (
    <div
      ref={popoverRef}
      className="fixed left-1/2 top-15 sm:top-17 z-[100] w-[calc(100%-2rem)] max-w-72 -translate-x-1/2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--foreground)] shadow-xl md:absolute md:left-auto md:right-0 md:bottom-full md:top-auto md:mb-6 md:w-72 md:translate-x-0"
    >
      <div className="mb-3">
        <h3 className="text-lg font-semibold text-[var(--foreground)]">
          {text.popoverTitle}
        </h3>
        <p className="mt-1 text-xs text-[var(--foreground)]/55">
          {text.popoverDescription}
        </p>
      </div>

      <GuestCounters guests={draft} onChange={setDraft} compact />

      <button
        type="button"
        onClick={() => onApply(draft)}
        className="mt-4 w-full rounded-xl bg-[var(--primary)] py-3 text-sm font-semibold text-[var(--on-primary)] shadow-md transition hover:brightness-90 active:scale-[0.98]"
      >
        {text.apply}
      </button>
    </div>
  );
}
