"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { formatStayDate } from "@/app/lib/stayDates";
import { useEscapeKey } from "@/app/hooks/useEscapeKey";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import StayDatePanel, {
  type DateField,
} from "@/app/rooms/[id]/_components/StayDatePanel";

const { dates: copy } = detailedRoomPageContent.booking;

type StayDateFieldsProps = {
  checkIn: string;
  checkOut: string;
  today: string;
  onCheckInChange: (date: string) => void;
  onCheckOutChange: (date: string) => void;
};

/**
 * Check-in / check-out buttons of the booking card with their dropdown
 * calendar. Owns which field's calendar is open (Esc closes it).
 */
export default function StayDateFields({
  checkIn,
  checkOut,
  today,
  onCheckInChange,
  onCheckOutChange,
}: StayDateFieldsProps) {
  const [openField, setOpenField] = useState<DateField | null>(null);

  useEscapeKey(openField !== null, () => setOpenField(null));

  // Check-in has the divider between the two halves
  const fields: { field: DateField; value: string; className: string }[] = [
    {
      field: "checkIn",
      value: checkIn,
      className: "border-r border-[var(--border)]",
    },
    { field: "checkOut", value: checkOut, className: "" },
  ];

  const pickDate = (date: string) => {
    if (openField === "checkIn") onCheckInChange(date);
    else onCheckOutChange(date);

    setOpenField(null);
  };

  return (
    <div className="relative mb-6">
      <p className="mb-3 text-[9px] uppercase tracking-[0.18em] text-[var(--muted)]">
        {copy.label}
      </p>

      <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-[var(--border)]">
        {fields.map(({ field, value, className }) => (
          <button
            key={field}
            type="button"
            onClick={() =>
              setOpenField((current) => (current === field ? null : field))
            }
            className={`group min-w-0 p-4 text-left transition-colors ${className} ${
              openField === field
                ? "bg-[var(--primary)]/[0.06]"
                : "hover:bg-[var(--background)]"
            }`}
          >
            <span className="mb-3 flex items-center gap-2 text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]">
              <CalendarDays size={13} className="text-[var(--primary)]" />
              {copy[field].label}
            </span>

            <span className="block text-sm font-medium">
              {value ? formatStayDate(value) : copy.empty}
            </span>

            <span className="mt-1 block text-[9px] text-[var(--muted)]">
              {copy[field].hint}
            </span>
          </button>
        ))}
      </div>

      {openField && (
        <StayDatePanel
          key={openField}
          field={openField}
          checkIn={checkIn}
          checkOut={checkOut}
          today={today}
          onPick={pickDate}
          onClose={() => setOpenField(null)}
        />
      )}
    </div>
  );
}
