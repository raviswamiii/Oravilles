import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/app/components/ui/SectionHeading";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import RelatedRoomGrid from "@/app/rooms/[id]/_components/RelatedRoomGrid";
import type { RoomCardData as RelatedRoom } from "@/app/components/rooms/RoomCard";

const { exploreRooms } = detailedRoomPageContent;

/**
 * Full-bleed "Find another place to belong" band. The heading and link are
 * server-rendered; the card grid is a client island (wishlist, ratings).
 */
export default function RelatedRooms({ rooms }: { rooms: RelatedRoom[] }) {
  return (
    <section className=" relative left-1/2 flex w-screen -translate-x-1/2 bg-[var(--surface)] px-[3vw] sm:px-[4vw] md:px-[6vw] lg:px-[8vw] xl:px-[10vw] py-10 lg:py-15">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <SectionHeading>
              {exploreRooms.heading}
              <span className="italic">{exploreRooms.highlightedHeading}</span>
            </SectionHeading>

            <p className="mt-4 max-w-[450px] text-sm leading-7 text-[var(--muted)]">
              {exploreRooms.description}
            </p>
          </div>

          <Link
            href="/rooms"
            className="group inline-flex items-center gap-3 border-b border-[var(--foreground)] pb-2 text-[9px] uppercase tracking-[0.17em] transition-colors hover:text-[var(--primary)]"
          >
            {exploreRooms.allRoomsLink}
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        <RelatedRoomGrid rooms={rooms} />
      </div>
    </section>
  );
}
