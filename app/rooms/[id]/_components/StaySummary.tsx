import { cormorant } from "@/app/lib/fonts";
import { formatCurrency } from "@/app/components/Currency";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import type { Party } from "@/app/rooms/[id]/_lib/stayRules";

const { summary: copy } = detailedRoomPageContent.booking;

type StaySummaryProps = {
  party: Party;
  pricePerNight: number;
  nights: number;
  totalPrice: number;
};

/** Price breakdown, guests and estimated total of the booking card. Stateless. */
export default function StaySummary({
  party: { adults, children, rooms },
  pricePerNight,
  nights,
  totalPrice,
}: StaySummaryProps) {
  return (
    <>
      {/* PRICE BREAKDOWN */}
      <div className="mt-8 border-t border-[var(--border)] pt-6">
        <p className="mb-5 text-[9px] uppercase tracking-[0.18em] text-[var(--muted)]">
          {copy.heading}
        </p>

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="text-[var(--muted)]">
              {copy.priceLine(formatCurrency(pricePerNight), nights, rooms)}
            </span>

            <span>{formatCurrency(totalPrice)}</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-[var(--muted)]">{copy.guestsLabel}</span>

            <span>{copy.guestsValue(adults, children)}</span>
          </div>
        </div>
      </div>

      {/* TOTAL */}
      <div className="mt-7 flex items-end justify-between border-t border-[var(--border)] pt-6">
        <div>
          <p className="text-[9px] uppercase tracking-[0.18em] text-[var(--muted)]">
            {copy.totalLabel}
          </p>

          <p className="mt-2 text-[10px] text-[var(--muted)]">
            {copy.totalHint(nights, rooms)}
          </p>
        </div>

        <p className={`${cormorant.className} text-4xl leading-none`}>
          {formatCurrency(totalPrice)}
        </p>
      </div>
    </>
  );
}
