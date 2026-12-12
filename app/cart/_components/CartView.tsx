"use client";

import { useState, type ReactNode } from "react";
import { cartPageContent } from "@/app/data/cartData";
import { readCart, saveCart, type CartItem } from "@/app/lib/cart";
import { useToday } from "@/app/hooks/useToday";
import { getStayIssues } from "@/app/cart/_lib/cartStays";
import { useCartItems } from "@/app/cart/_components/useCartItems";
import CartIntro from "@/app/cart/_components/CartIntro";
import CartItemsList from "@/app/cart/_components/CartItemsList";
import CartSummary from "@/app/cart/_components/CartSummary";
import BookingSuccess, {
  type BookedSummary,
} from "@/app/cart/_components/BookingSuccess";

type CartViewProps = {
  /** Shown when the cart is empty (a Server Component from page.tsx). */
  emptyState: ReactNode;
};

/**
 * The cart page body. Reads the cart from localStorage (live), checks each
 * stay against today's date and room availability, and swaps to the
 * success screen once a booking request is sent.
 *
 * State: `booked` (the confirmation details). The cart itself lives in
 * localStorage; the contact form owns its own fields.
 */
export default function CartView({ emptyState }: CartViewProps) {
  const cartItems = useCartItems();
  const today = useToday();
  const [booked, setBooked] = useState<BookedSummary | null>(null);

  if (!cartItems) {
    return (
      <main className="flex min-h-[70svh] items-center justify-center">
        <p className="text-xs text-[var(--muted)]">{cartPageContent.loading}</p>
      </main>
    );
  }

  if (booked) return <BookingSuccess {...booked} />;

  // Re-checked on every render, so a stay booked in another tab shows up here
  const stayIssues = getStayIssues(cartItems, today);
  const hasStayIssues = Object.values(stayIssues).some(Boolean);

  const removeItem = (id: string) =>
    saveCart(cartItems.filter((item) => item.id !== id));

  // Remove only the stays that were just booked: a stay added in another
  // tab meanwhile stays in the cart
  const handleBooked = (summary: BookedSummary) => {
    const bookedIds = new Set(cartItems.map((item) => item.id));
    setBooked(summary);
    saveCart(readCart<CartItem>().filter((item) => !bookedIds.has(item.id)));
  };

  return (
    <main className="min-h-screen">
      <CartIntro stayCount={cartItems.length} />

      {cartItems.length === 0 ? (
        emptyState
      ) : (
        <section className="grid grid-cols-1 gap-10 pb-16 lg:grid-cols-[1fr_370px] lg:gap-14">
          <CartItemsList
            items={cartItems}
            stayIssues={stayIssues}
            onRemove={removeItem}
            onClear={() => saveCart([])}
          />

          <CartSummary
            items={cartItems}
            hasStayIssues={hasStayIssues}
            onBooked={handleBooked}
          />
        </section>
      )}
    </main>
  );
}
