"use client";

import { useState } from "react";
import { Check, ChevronDown, Minus, Plus, Users, X } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { useEscapeKey } from "@/app/hooks/useEscapeKey";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import type { Party } from "@/app/rooms/[id]/_lib/stayRules";

const { guests: copy } = detailedRoomPageContent.booking;

const STEP_BUTTON =
  "flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-[var(--primary)] hover:text-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-30";

type CounterRowProps = {
  label: string;
  hint: string;
  value: number;
  onChange: (value: number) => void;
  canDecrease: boolean;
  canIncrease: boolean;
  removeLabel: string;
  addLabel: string;
};

function CounterRow({
  label,
  hint,
  value,
  onChange,
  canDecrease,
  canIncrease,
  removeLabel,
  addLabel,
}: CounterRowProps) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--border)] py-5">
      <div>
        <p className="text-xs font-medium">{label}</p>
        <p className="mt-1 text-[10px] text-[var(--muted)]">{hint}</p>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => onChange(value - 1)}
          disabled={!canDecrease}
          aria-label={removeLabel}
          className={STEP_BUTTON}
        >
          <Minus size={14} />
        </button>

        <span className="w-5 text-center text-sm tabular-nums">{value}</span>

        <button
          type="button"
          onClick={() => onChange(value + 1)}
          disabled={!canIncrease}
          aria-label={addLabel}
          className={STEP_BUTTON}
        >
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}

type GuestSelectorProps = {
  party: Party;
  /** Guests one room of this type sleeps. */
  guestsPerRoom: number;
  /** Rooms of this type free for the dates (null until known). */
  roomsLeft: number | null;
  /** The most rooms the party may take. */
  maxRooms: number;
  onChange: (changes: Partial<Party>) => void;
};

/**
 * "Who is coming?" field with its adults / children / rooms panel.
 * Owns whether the panel is open (Esc, ×, Apply or a click on the frosted
 * card close it).
 *
 * Party rules: every room needs an adult, the rooms must sleep everyone,
 * and no more rooms than are free (or than there are adults).
 */
export default function GuestSelector({
  party,
  guestsPerRoom,
  roomsLeft,
  maxRooms,
  onChange,
}: GuestSelectorProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEscapeKey(open, close);

  const { adults, children, rooms } = party;
  const guests = adults + children;
  const isFull = guests >= guestsPerRoom * rooms;

  return (
    <>
      {/* While the panel is open, frost the rest of the booking card so
          nothing peeks out half-covered below it. Its nearest positioned
          ancestor is the card, so it covers the whole card. */}
      {open && (
        <div
          aria-hidden="true"
          onClick={close}
          className="absolute inset-0 z-20 rounded-[28px] bg-[var(--surface)]/80 backdrop-blur-[2px]"
        />
      )}

      {/* Raised above the frosted card */}
      <div className={`relative ${open ? "z-30" : ""}`}>
        <p className="mb-3 text-[9px] uppercase tracking-[0.18em] text-[var(--muted)]">
          {copy.label}
        </p>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all duration-300 ${
            open
              ? "border-[var(--primary)] bg-[var(--primary)]/[0.035]"
              : "border-[var(--border)] hover:border-[var(--primary)]/50"
          }`}
        >
          <span className="flex items-center gap-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary)]/10">
              <Users
                size={17}
                strokeWidth={1.4}
                className="text-[var(--primary)]"
              />
            </span>

            <span className="block">
              <span className="block text-xs font-medium">
                {copy.summary(guests, rooms)}
              </span>

              <span className="mt-1 block text-[10px] text-[var(--muted)]">
                {copy.summaryHint}
              </span>
            </span>
          </span>

          <ChevronDown
            size={17}
            className={`text-[var(--muted)] transition-transform duration-300 ${
              open ? "rotate-180 text-[var(--primary)]" : ""
            }`}
          />
        </button>

        {open && (
          <div className="absolute left-0 right-0 top-full z-30 mt-3 rounded-[22px] border border-[var(--border)] bg-[var(--background)] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.14)] sm:p-6">
            {/* PANEL HEADING */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className={`${cormorant.className} text-2xl`}>
                  {copy.panelTitle}
                </p>
                <p className="mt-1 text-[10px] text-[var(--muted)]">
                  {copy.panelSubtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={close}
                aria-label={copy.close}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] transition hover:bg-[var(--surface)]"
              >
                <X size={14} />
              </button>
            </div>

            <CounterRow
              label={copy.adults.label}
              hint={copy.adults.hint}
              value={adults}
              onChange={(value) => onChange({ adults: Math.max(rooms, value) })}
              canDecrease={adults > rooms}
              canIncrease={!isFull}
              removeLabel={copy.adults.remove}
              addLabel={copy.adults.add}
            />

            <CounterRow
              label={copy.children.label}
              hint={copy.children.hint}
              value={children}
              onChange={(value) => onChange({ children: Math.max(0, value) })}
              canDecrease={children > 0}
              canIncrease={!isFull}
              removeLabel={copy.children.remove}
              addLabel={copy.children.add}
            />

            <CounterRow
              label={copy.rooms.label}
              hint={copy.rooms.hint(guestsPerRoom, roomsLeft)}
              value={rooms}
              onChange={(value) => onChange({ rooms: value })}
              // Fewer rooms must still sleep everyone
              canDecrease={rooms > 1 && guests <= guestsPerRoom * (rooms - 1)}
              canIncrease={rooms < maxRooms}
              removeLabel={copy.rooms.remove}
              addLabel={copy.rooms.add}
            />

            {/* APPLY */}
            <button
              type="button"
              onClick={close}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--foreground)] py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--background)] transition-opacity hover:opacity-80"
            >
              <Check size={14} />
              {copy.apply}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
