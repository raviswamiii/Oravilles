import { BedDouble, MapPin, Sparkles, Users } from "lucide-react";
import SectionHeading from "@/app/components/ui/SectionHeading";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import type { Room } from "@/app/rooms/[id]/_lib/room";

const { roomExperience, highlights } = detailedRoomPageContent;

/**
 * "Everything you need to unwind." intro and the four room facts (guests,
 * beds, size, location). Server Component, no state.
 */
export default function RoomOverview({ room }: { room: Room }) {
  const facts = [
    {
      icon: Users,
      value: highlights.guests(room.guests),
      label: highlights.guestsLabel,
    },
    { icon: BedDouble, value: room.beds, label: highlights.bedsLabel },
    { icon: Sparkles, value: room.size, label: highlights.sizeLabel },
    { icon: MapPin, value: room.location, label: highlights.locationLabel },
  ];

  return (
    <>
      {/* SECTION INTRO */}
      <div className="mb-10">
        <SectionHeading>
          {roomExperience.heading}
          <span className="italic text-[var(--primary)]">
            {roomExperience.highlightedHeading}
          </span>
        </SectionHeading>

        <p className="mt-5 max-w-[510px] text-sm leading-7 text-[var(--muted)]">
          {roomExperience.description}
        </p>
      </div>

      {/* ROOM FACTS */}
      <div className="border-y border-[var(--border)] py-9 flex justify-center lg:justify-start">
        <div className="grid grid-cols-2 gap-x-15 lg:gap-x-30 gap-y-10 sm:grid-cols-4">
          {facts.map(({ icon: Icon, value, label }) => (
            <div key={label} className="group">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] transition-colors duration-300 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)]/5">
                <Icon
                  size={19}
                  strokeWidth={1.3}
                  className="text-[var(--primary)]"
                />
              </div>

              <p className="text-xs font-medium">{value}</p>

              <p className="mt-2 text-[10px] text-[var(--muted)]">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
