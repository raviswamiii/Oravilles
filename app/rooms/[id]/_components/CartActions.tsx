"use client";

import FormMessage from "@/app/components/ui/FormMessage";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { useSignInGate } from "@/app/lib/auth";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import { addStayToCart, type CartRoom } from "@/app/rooms/[id]/_lib/roomCart";
import { useCartMatch } from "@/app/rooms/[id]/_lib/useBookingStatus";
import { getStayPath, type Stay } from "@/app/rooms/[id]/_lib/stayRules";

const { cart: copy } = detailedRoomPageContent.booking;

type CartActionsProps = {
  room: CartRoom;
  stay: Stay;
  nights: number;
  totalPrice: number;
  /** Why the stay can't be booked ("" when it can); disables the button. */
  availabilityError: string;
};

// Identifies a selection, so a message is only shown for the stay it was about
const getStayKey = (stay: Stay) =>
  [stay.checkIn, stay.checkOut, stay.adults, stay.children, stay.rooms].join("|");

/**
 * Add to cart / Update cart / View cart, depending on what the cart holds
 * for this room on these dates, plus the result message. Owns that
 * message; it disappears once the selection changes.
 */
export default function CartActions({
  room,
  stay,
  nights,
  totalPrice,
  availabilityError,
}: CartActionsProps) {
  const requireSignIn = useSignInGate();
  const cartMatch = useCartMatch(room.id, stay);
  const [notice, setNotice] = useState<{
    stayKey: string;
    text: string;
    failed: boolean;
  } | null>(null);

  const stayKey = getStayKey(stay);
  const shownNotice = notice?.stayKey === stayKey ? notice : null;

  const handleAddToCart = () => {
    if (availabilityError) return;

    // Signed out: explain why, then bring the visitor back to this stay
    if (!requireSignIn(copy.signInPrompt, getStayPath(room.id, stay))) return;

    const result = addStayToCart(room, stay, { nights, totalPrice });
    const text =
      result === "added"
        ? copy.added(stay.rooms)
        : result === "updated"
          ? copy.updated
          : copy.failed;

    setNotice({ stayKey, text, failed: result === "failed" });
  };

  return (
    <>
      {cartMatch === "same" ? (
        <Link
          href="/cart"
          className="group mt-7 flex w-full items-center justify-between rounded-full border border-[var(--foreground)] bg-[var(--foreground)] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--background)] transition-opacity duration-300 hover:opacity-85"
        >
          <span>{copy.view}</span>

          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
            <ArrowUpRight size={16} />
          </span>
        </Link>
      ) : (
        <>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={Boolean(availabilityError)}
            className="group mt-7 flex w-full items-center justify-between rounded-full border border-[var(--foreground)] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--foreground)] transition-all duration-300 hover:bg-[var(--foreground)] hover:text-[var(--background)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[var(--foreground)]"
          >
            <span>{cartMatch === "overlap" ? copy.update : copy.add}</span>

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)]/10 transition-colors group-hover:bg-white/10">
              <Plus size={16} />
            </span>
          </button>

          {/* This room is already in the cart for overlapping dates */}
          {cartMatch === "overlap" && (
            <p className="mt-3 text-center text-[10px] leading-[1.7] text-[var(--muted)]">
              {copy.overlapNote}{" "}
              <Link
                href="/cart"
                className="text-[var(--primary)] underline underline-offset-2"
              >
                {copy.view}
              </Link>
            </p>
          )}
        </>
      )}

      {shownNotice && (
        <FormMessage
          variant="box"
          role={shownNotice.failed ? "alert" : "status"}
          tone={shownNotice.failed ? "error" : "success"}
          className="mt-3"
        >
          {shownNotice.text}
        </FormMessage>
      )}
    </>
  );
}
