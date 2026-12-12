"use client";

import { useState, type Ref } from "react";
import { CalendarDays } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { formatStayDate } from "@/app/lib/stayDates";
import { homeSearchData } from "@/app/data/homePageData";
import StayCalendar, { type StayRange } from "@/app/components/ui/StayCalendar";
import SearchFieldTrigger from "@/app/(home)/_components/SearchFieldTrigger";

type DatesPickerProps = StayRange & {
  today: string;
  open: boolean;
  onToggle: () => void;
  /**
   * Called on every day click inside the dropdown with the range so far
   * (clears a stale error; a complete range is kept straight away).
   */
  onEdit: (range: StayRange) => void;
  onApply: (range: StayRange) => void;
  popoverRef: Ref<HTMLDivElement>;
};

const text = homeSearchData.dates;

/**
 * Desktop "Select Dates" column and its two-month dropdown. Picking both
 * dates keeps them at once (so Search or a click outside doesn't lose
 * them); "Apply Dates" also closes the dropdown, and is how a cleared
 * range is kept.
 */
export default function DatesPicker({
  checkIn,
  checkOut,
  today,
  open,
  onToggle,
  onEdit,
  onApply,
  popoverRef,
}: DatesPickerProps) {
  return (
    <div className="relative z-40 w-full border-r border-[var(--border)]/60">
      <SearchFieldTrigger
        icon={CalendarDays}
        label={text.label}
        value={
          checkIn && checkOut
            ? `${formatStayDate(checkIn)} – ${formatStayDate(checkOut)}`
            : text.placeholder
        }
        expanded={open}
        onClick={onToggle}
      />

      {open && (
        <DatesPopover
          initialRange={{ checkIn, checkOut }}
          today={today}
          onEdit={onEdit}
          onApply={onApply}
          popoverRef={popoverRef}
        />
      )}
    </div>
  );
}

type DatesPopoverProps = Pick<
  DatesPickerProps,
  "today" | "onEdit" | "onApply" | "popoverRef"
> & { initialRange: StayRange };

/** Mounted only while open, so the draft starts from the applied dates each time. */
function DatesPopover({
  initialRange,
  today,
  onEdit,
  onApply,
  popoverRef,
}: DatesPopoverProps) {
  const [draft, setDraft] = useState(initialRange);

  const summary = [
    { label: text.checkIn, value: draft.checkIn },
    { label: text.checkOut, value: draft.checkOut },
  ];

  return (
    <div
      ref={popoverRef}
      className="fixed left-1/2 top-15 sm:top-17 z-[100] w-[calc(100%-2rem)] max-w-[480px] -translate-x-1/2 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--foreground)] shadow-2xl md:absolute md:left-1/2 md:bottom-full md:top-auto md:mb-6 md:w-[480px] md:-translate-x-1/2"
    >
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className={`${cormorant.className} text-xl font-semibold`}>
            {text.popoverTitle}
          </h3>
        </div>

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
          <CalendarDays size={16} />
        </div>
      </div>

      {/* Selected dates */}
      <div className="mb-3 grid grid-cols-2 gap-2.5">
        {summary.map((field) => (
          <div
            key={field.label}
            className="rounded-xl border border-[var(--primary)]/30 bg-[var(--primary)]/5 px-3 py-2"
          >
            <p className="text-[10px] uppercase tracking-widest text-[var(--foreground)]/50">
              {field.label}
            </p>
            <p className="mt-0.5 text-[13px] font-semibold">
              {field.value ? formatStayDate(field.value) : text.emptyValue}
            </p>
          </div>
        ))}
      </div>

      <StayCalendar
        checkIn={draft.checkIn}
        checkOut={draft.checkOut}
        minDate={today}
        monthsShown={2}
        size="compact"
        onSelect={(range) => {
          setDraft(range);
          onEdit(range);
        }}
        onClear={() => setDraft({ checkIn: "", checkOut: "" })}
        footerAction={
          <button
            type="button"
            onClick={() => onApply(draft)}
            // Needs both dates, or none to clear them
            disabled={Boolean(draft.checkIn) !== Boolean(draft.checkOut)}
            className="rounded-xl bg-[var(--primary)] px-4 py-2 text-xs font-semibold text-[var(--on-primary)] shadow-md transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {text.apply}
          </button>
        }
      />
    </div>
  );
}
