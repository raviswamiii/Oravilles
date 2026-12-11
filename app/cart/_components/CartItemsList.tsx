import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { cartPageContent } from "@/app/data/cartData";
import type { CartItem } from "@/app/lib/cart";
import CartItemRow from "@/app/cart/_components/CartItemRow";

type CartItemsListProps = {
  items: CartItem[];
  /** Problem per item id ("" = fine), from getStayIssues. */
  stayIssues: Record<string, string>;
  onRemove: (id: string) => void;
  onClear: () => void;
};

const { items: text } = cartPageContent;

/**
 * "Selected rooms": the clear-cart action, one row per stay (newest first)
 * and a link back to the rooms. Stateless.
 */
export default function CartItemsList({
  items,
  stayIssues,
  onRemove,
  onClear,
}: CartItemsListProps) {
  return (
    <div>
      <div className="mb-7 flex items-center justify-between border-b border-[var(--border)] pb-5">
        <h2 className={`${cormorant.className} text-3xl`}>{text.heading}</h2>

        <button
          type="button"
          onClick={onClear}
          className="text-[9px] uppercase tracking-[0.15em] text-[var(--muted)]"
        >
          {text.clear}
        </button>
      </div>

      <div className="space-y-7">
        {[...items].reverse().map((item) => (
          <CartItemRow
            key={item.id}
            item={item}
            issue={stayIssues[item.id] ?? ""}
            onRemove={onRemove}
          />
        ))}
      </div>

      <Link
        href="/rooms"
        className="mt-8 inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.16em] text-[var(--muted)] transition-colors hover:text-[var(--primary)]"
      >
        <ArrowLeft size={14} />
        {text.continueExploring}
      </Link>
    </div>
  );
}
