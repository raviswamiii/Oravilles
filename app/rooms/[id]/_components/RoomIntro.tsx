import { MapPin, Users } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { formatCurrency } from "@/app/components/Currency";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import RoomRatingBadge from "@/app/rooms/[id]/_components/RoomRatingBadge";
import type { Room } from "@/app/rooms/[id]/_lib/room";

const { intro } = detailedRoomPageContent;

/**
 * Page intro: the room name (the page's only <h1>), location, live rating,
 * guest limit and nightly price. Server Component; only the rating is a
 * client island.
 */
export default function RoomIntro({ room }: { room: Room }) {
  return (
    <section className="pt-10 lg:shrink-0 lg:pt-15">
      <div className="flex flex-col justify-between gap-4 lg:gap-7 lg:flex-row lg:items-end">
        <div>
          <h1
            className={`${cormorant.className} font-bold lg:font-semibold text-[clamp(2.5rem,8vw,5.5rem)] leading-none`}
          >
            {room.name}
          </h1>

          {/* Short labels on phones keep all three facts on one line */}
          <div className="mt-3 lg:mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--muted)] sm:gap-x-6">
            <span className="inline-flex items-center gap-1.5 sm:gap-2">
              <MapPin size={14} className="shrink-0" />
              {room.location}
            </span>

            <RoomRatingBadge roomId={room.id} />

            <span className="inline-flex items-center gap-1.5 sm:gap-2">
              <Users size={14} className="shrink-0" />
              <span>
                {intro.guests(room.guests)}
                <span className="hidden sm:inline">
                  {intro.guestsSuffixDesktopOnly}
                </span>
              </span>
            </span>
          </div>
        </div>

        {/* Divider sets the price apart on phones; inline on desktop */}
        <div className="border-t border-[var(--border)] pt-4 lg:border-0 lg:pt-0 lg:text-right">
          <p className={`${cormorant.className} text-4xl`}>
            {formatCurrency(room.price)}
            <span className="ml-2 font-sans text-xs text-[var(--muted)]">
              {intro.perNight}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
