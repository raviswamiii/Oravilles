import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BedDouble,
  Heart,
  MapPin,
  Star,
  Users,
} from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { wishlistPageContent } from "@/app/data/wishlistData";
import { formatCurrency } from "@/app/components/Currency";
import type { SavedRoom } from "@/app/wishlist/_components/useSavedRooms";

type SavedRoomCardProps = {
  room: SavedRoom;
  /** Live rating (useRoomRating), shown with one decimal on the photo. */
  rating: number;
  onRemove: (roomId: number) => void;
};

const { card: text } = wishlistPageContent;

/**
 * A saved room: photo with tag, filled heart (removes it) and rating,
 * then details, "Starting from" price and a "View Room" button.
 * Unlike RoomCard the card itself is not a link. Stateless.
 */
export default function SavedRoomCard({
  room,
  rating,
  onRemove,
}: SavedRoomCardProps) {
  return (
    <article className="group min-w-0">
      {/* IMAGE */}
      <div className="relative h-[250px] sm:h-[300px] lg:h-[330px] lg:rounded-[30px] overflow-hidden rounded-[24px] bg-[var(--border)]">
        <Image
          src={room.image}
          alt={room.name}
          fill
          sizes="(min-width: 1280px) 27vw, (min-width: 1024px) 28vw, (min-width: 640px) 46vw, 94vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[9px] font-medium uppercase tracking-wider text-white backdrop-blur-md">
          {room.tag}
        </span>

        {/* REMOVE BUTTON */}
        <button
          type="button"
          onClick={() => onRemove(room.id)}
          aria-label={text.removeLabel(room.name)}
          aria-pressed={true}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#332c26] backdrop-blur-md transition-all duration-300 hover:scale-110"
        >
          <Heart
            size={17}
            strokeWidth={1.5}
            fill="currentColor"
            className="text-[var(--primary)]"
          />
        </button>

        {/* IMAGE BOTTOM LABEL */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-3 py-2 text-white backdrop-blur-md">
          <Star size={12} fill="currentColor" className="text-[#e6b77c]" />

          <span className="text-[10px] font-medium">
            {rating.toFixed(1)} {text.ratingSuffix}
          </span>
        </div>
      </div>

      {/* DETAILS */}
      <div className="pt-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3
              className={`${cormorant.className} truncate text-3xl font-medium leading-tight transition-colors duration-300 group-hover:text-[var(--primary)]`}
            >
              {room.name}
            </h3>

            <p className="mt-1 truncate text-xs text-[var(--foreground)]/50">
              {room.description}
            </p>
          </div>
        </div>

        {/* ROOM FEATURES */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-5 text-[10px] text-[var(--foreground)]/60">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Users size={13} className="text-[var(--primary)]" />
              {room.guests} {text.guests}
            </span>

            <span className="flex items-center gap-1.5">
              <BedDouble size={13} className="text-[var(--primary)]" />
              {room.beds}
            </span>
          </div>

          <span className="flex items-center gap-1.5">
            <MapPin size={13} className="text-[var(--primary)]" />
            {room.location}
          </span>
        </div>

        {/* PRICE AND ACTION */}
        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-[9px] uppercase tracking-wider text-[var(--foreground)]/45">
              {text.priceFrom}
            </p>

            <div className="flex items-baseline gap-1.5">
              <span
                className={`${cormorant.className} text-3xl font-semibold sm:text-4xl`}
              >
                {formatCurrency(room.price)}
              </span>

              <span className="text-[10px] text-[var(--foreground)]/50">
                {text.perNight}
              </span>
            </div>
          </div>

          <Link
            href={`/rooms/${room.id}`}
            className="group/btn flex h-11 shrink-0 items-center gap-3 rounded-full bg-[var(--primary)] px-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--on-primary)] transition-all duration-300 hover:brightness-110"
          >
            {text.viewRoom}
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
