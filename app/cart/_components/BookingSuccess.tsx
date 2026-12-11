import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { cartPageContent } from "@/app/data/cartData";

/** What the confirmation needs to know about the request just sent. */
export type BookedSummary = {
  stayCount: number;
  email: string;
};

const { success } = cartPageContent;

/**
 * Confirmation shown in place of the cart after a booking request is sent.
 * It replaces the whole page, so its title is the page's only h1. Stateless.
 */
export default function BookingSuccess({ stayCount, email }: BookedSummary) {
  return (
    <main className="flex min-h-[75svh] items-center justify-center px-5">
      <section className="w-full max-w-xl py-16 text-center">
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]">
          <ShoppingBag
            size={28}
            strokeWidth={1.3}
            className="text-[var(--primary)]"
          />
        </div>

        <h1
          className={`${cormorant.className} text-5xl leading-tight sm:text-6xl`}
        >
          {success.heading}
        </h1>

        <p className="mx-auto mt-5 max-w-md text-xs leading-7 text-[var(--muted)]">
          {success.message(stayCount)}{" "}
          <span className="text-[var(--foreground)]">{email}</span>.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/bookings"
            className="inline-flex items-center gap-3 rounded-full bg-[var(--foreground)] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--background)] transition-opacity hover:opacity-80"
          >
            {success.viewBookings}
            <ArrowUpRight size={15} />
          </Link>

          <Link
            href="/rooms"
            className="inline-flex items-center gap-3 rounded-full border border-[var(--foreground)] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] transition-opacity hover:opacity-80"
          >
            {success.exploreMore}
          </Link>
        </div>
      </section>
    </main>
  );
}
