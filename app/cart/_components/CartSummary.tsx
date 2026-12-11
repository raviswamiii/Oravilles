import { cormorant } from "@/app/lib/fonts";
import { cartPageContent } from "@/app/data/cartData";
import { formatCurrency } from "@/app/components/Currency";
import type { CartItem } from "@/app/lib/cart";
import { getSubtotal, getTotalRooms } from "@/app/cart/_lib/cartStays";
import BookingDetailsForm from "@/app/cart/_components/BookingDetailsForm";
import type { BookedSummary } from "@/app/cart/_components/BookingSuccess";

type CartSummaryProps = {
  items: CartItem[];
  hasStayIssues: boolean;
  onBooked: (summary: BookedSummary) => void;
};

const { summary: text } = cartPageContent;

/**
 * Sticky sidebar: stay and room counts, estimated total, then the contact
 * form that sends the booking request. Stateless (the form owns its fields).
 */
export default function CartSummary({
  items,
  hasStayIssues,
  onBooked,
}: CartSummaryProps) {
  const subtotal = getSubtotal(items);

  const rows = [
    { label: text.selectedStays, value: items.length },
    { label: text.totalRooms, value: getTotalRooms(items) },
    { label: text.subtotal, value: formatCurrency(subtotal) },
  ];

  return (
    <aside className="lg:sticky lg:top-10 lg:self-start">
      <div className="rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-8">
        <h2 className={`${cormorant.className} text-4xl`}>{text.heading}</h2>

        <div className="mt-8 space-y-5 border-y border-[var(--border)] py-6">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between text-xs"
            >
              <span className="text-[var(--muted)]">{row.label}</span>
              <span>{row.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-7 flex items-end justify-between gap-3">
          <div>
            <p className="text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
              {text.total}
            </p>
            <p className="mt-2 text-[9px] text-[var(--muted)]">
              {text.taxNote}
            </p>
          </div>

          <p className={`${cormorant.className} text-4xl`}>
            {formatCurrency(subtotal)}
          </p>
        </div>

        <p className="mt-6 text-[10px] leading-[1.8] text-[var(--muted)]">
          {text.storageNote}
        </p>

        <BookingDetailsForm
          items={items}
          hasStayIssues={hasStayIssues}
          onBooked={onBooked}
        />
      </div>
    </aside>
  );
}
