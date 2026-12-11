"use client";

import { Heart } from "lucide-react";
import { wishlistPageContent } from "@/app/data/wishlistData";
import { useSavedRooms } from "@/app/wishlist/_components/useSavedRooms";

/** "3 Saved Stays" pill under the hero title. Reads the live wishlist. */
export default function SavedStaysCount() {
  const savedRooms = useSavedRooms();

  return (
    <div className="mt-8 flex items-center gap-3 rounded-full border border-[var(--border)] px-5 py-3">
      <Heart size={15} className="text-[var(--primary)]" />

      <span className="text-[10px] font-medium uppercase tracking-[0.15em]">
        {wishlistPageContent.hero.savedCount(savedRooms.length)}
      </span>
    </div>
  );
}
