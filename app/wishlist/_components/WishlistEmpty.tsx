import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { wishlistPageContent } from "@/app/data/wishlistData";

const { emptyState } = wishlistPageContent;

/** Nothing-saved-yet message with a link to the rooms. Server, no state. */
export default function WishlistEmpty() {
  return (
    <div className="flex min-h-[430px] flex-col items-center justify-center rounded-[28px] border border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center">
      <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)]">
        <Heart size={30} strokeWidth={1} className="text-[var(--primary)]" />
      </div>

      <h3 className={`${cormorant.className} text-4xl font-medium sm:text-5xl`}>
        {emptyState.heading}
      </h3>

      <p className="mt-4 max-w-sm text-xs leading-7 text-[var(--foreground)]/50">
        {emptyState.description}
      </p>

      <Link
        href="/rooms"
        className="group mt-8 flex items-center gap-4 rounded-full bg-[var(--primary)] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--on-primary)] transition-all duration-300 hover:brightness-110"
      >
        {emptyState.cta}
        <ArrowUpRight
          size={15}
          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </Link>
    </div>
  );
}
