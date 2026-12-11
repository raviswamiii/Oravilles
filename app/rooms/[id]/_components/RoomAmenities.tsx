import {
  AirVent,
  BrushCleaning,
  Coffee,
  LockKeyhole,
  ShowerHead,
  Tv,
  UtensilsCrossed,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import {
  detailedRoomPageContent,
  type RoomAmenityIcon,
} from "@/app/data/roomDetailContentData";

const { roomAmenities, amenitiesHeading } = detailedRoomPageContent;

// Icon for each `icon` key in roomAmenities
const AMENITY_ICONS: Record<RoomAmenityIcon, LucideIcon> = {
  wifi: Wifi,
  air: AirVent,
  tv: Tv,
  shower: ShowerHead,
  coffee: Coffee,
  dining: UtensilsCrossed,
  safe: LockKeyhole,
  housekeeping: BrushCleaning,
};

/** "What this room offers" amenity list. Server Component, no state. */
export default function RoomAmenities() {
  return (
    <div className="mt-9">
      <h3 className={`${cormorant.className} text-3xl font-medium`}>
        {amenitiesHeading}
      </h3>

      <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 sm:gap-x-6 xl:grid-cols-3">
        {roomAmenities.map((amenity) => {
          const Icon = AMENITY_ICONS[amenity.icon];

          return (
            <li key={amenity.label} className="flex items-center gap-3 text-xs">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)]">
                <Icon
                  size={16}
                  strokeWidth={1.4}
                  className="text-[var(--primary)]"
                />
              </span>
              {amenity.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
