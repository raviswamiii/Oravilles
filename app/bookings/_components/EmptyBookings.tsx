import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { bookingsPageContent } from "@/app/data/bookingsData";

const { emptyState } = bookingsPageContent;

/** No-bookings message with a link to the rooms. Server Component, no state. */
export default function EmptyBookings() {
  return (
    <section className="flex min-h-[380px] flex-col items-center justify-center border-y border-[var(--border)] px-5 text-center">
      <h2 className={`${cormorant.className} text-4xl sm:text-5xl`}>
        {emptyState.heading}
      </h2>

      <p className="mt-4 max-w-[380px] text-xs leading-7 text-[var(--muted)]">
        {emptyState.description}
      </p>

      <Link
        href="/rooms"
        className="mt-8 inline-flex items-center gap-3 rounded-full bg-[var(--foreground)] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--background)] transition-opacity hover:opacity-80"
      >
        {emptyState.cta}
        <ArrowUpRight size={15} />
      </Link>
    </section>
  );
}
