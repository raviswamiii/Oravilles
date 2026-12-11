import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { wishlistPageContent } from "@/app/data/wishlistData";

const { bottomCta } = wishlistPageContent;

/** "There's more to discover." with a link to the rooms. Server, no state. */
export default function WishlistBottomCta() {
  return (
    <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-[var(--border)] pt-10 sm:flex-row">
      <div>
        <p className={`${cormorant.className} text-3xl font-medium`}>
          {bottomCta.heading}
        </p>
      </div>

      <Link
        href="/rooms"
        className="group flex items-center gap-4 border-b border-[var(--primary)]/50 pb-2 text-[10px] font-medium uppercase tracking-[0.15em] transition-colors hover:text-[var(--primary)]"
      >
        {bottomCta.link}
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--primary)]/50 text-[var(--primary)] transition-all duration-300 group-hover:bg-[var(--primary)] group-hover:text-[var(--on-primary)]">
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </span>
      </Link>
    </div>
  );
}
