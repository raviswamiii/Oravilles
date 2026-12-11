import { ClipboardList } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { bookingsPageContent } from "@/app/data/bookingsData";
import { plural } from "@/app/lib/cart";

const { intro } = bookingsPageContent;

/** Page title ("My Bookings.") with the number of bookings. Stateless. */
export default function BookingsIntro({
  bookingCount,
}: {
  bookingCount: number;
}) {
  return (
    <section className="pt-12 pb-10 lg:pt-16 lg:pb-14">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <h1
          className={`${cormorant.className} text-6xl font-medium leading-none sm:text-7xl lg:text-8xl`}
        >
          {intro.title}
          <span className="text-[var(--primary)]">.</span>
        </h1>

        <p className="flex items-center gap-3 text-xs text-[var(--muted)]">
          <ClipboardList
            size={17}
            strokeWidth={1.4}
            className="text-[var(--primary)]"
          />
          {plural(bookingCount, intro.bookingUnit)}
        </p>
      </div>
    </section>
  );
}
