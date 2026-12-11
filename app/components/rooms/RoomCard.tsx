import Image from "next/image";
import Link from "next/link";
import { BedDouble, Heart, MapPin, Star, Users } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { formatCurrency } from "@/app/components/Currency";
import { roomCardContent as copy } from "@/app/data/roomsPageData";

/** The fields of a room (see `rooms` in roomsPageData) the card shows. */
export type RoomCardData = {
  id: number;
  name: string;
  image: string;
  /** Badge on the image, e.g. "Garden View". */
  tag: string;
  description: string;
  guests: number;
  beds: string;
  location: string;
  /** Nightly price in the site currency. */
  price: number;
};

export type RoomCardProps = {
  room: RoomCardData;
  /** Live rating (e.g. from useRoomRating), shown with one decimal. */
  rating: number;
  isFavorite: boolean;
  onToggleFavorite: (roomId: number) => void;
  /** `sizes` for the cover image; match it to the grid the card sits in. */
  imageSizes?: string;
  /** Where the card links. Default: `/rooms/{id}`. */
  href?: string;
  /** Accessible name of the card link. Default: "Enquire about {name}". */
  linkLabel?: string;
  /** Height utilities of the photo. Default is shorter from xl up. */
  imageHeightClassName?: string;
};

const DEFAULT_IMAGE_HEIGHT =
  "h-[250px] sm:h-[300px] lg:h-[330px] xl:h-[250px]";

/**
 * Room card: cover image with a tag and a wishlist heart, then name,
 * description, guests/beds/location, nightly price and rating. The whole
 * card links to the room page; the heart sits above that link.
 *
 * Stateless. It takes a callback, so render it from a Client Component.
 */
export default function RoomCard({
  room,
  rating,
  isFavorite,
  onToggleFavorite,
  imageSizes = "(min-width: 1280px) 20vw, (min-width: 1024px) 28vw, (min-width: 640px) 46vw, 94vw",
  href = `/rooms/${room.id}`,
  linkLabel = copy.defaultLinkLabel(room.name),
  imageHeightClassName = DEFAULT_IMAGE_HEIGHT,
}: RoomCardProps) {
  return (
    <article className="group relative min-w-0 cursor-pointer">
      {/* Image */}
      <div
        className={`relative ${imageHeightClassName} overflow-hidden rounded-[24px] bg-[var(--border)] lg:rounded-[30px]`}
      >
        <Image
          src={room.image}
          alt={room.name}
          fill
          sizes={imageSizes}
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-70" />

        {/* Category */}
        <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[9px] font-medium uppercase tracking-wider text-white backdrop-blur-md">
          {room.tag}
        </span>

        {/* Favourite */}
        <button
          type="button"
          onClick={() => onToggleFavorite(room.id)}
          aria-label={copy.favouriteLabel(room.name)}
          aria-pressed={isFavorite}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#332c26] backdrop-blur-md transition-all duration-300 hover:scale-110"
        >
          <Heart
            size={17}
            strokeWidth={1.5}
            fill={isFavorite ? "currentColor" : "none"}
            className={isFavorite ? "text-[var(--primary)]" : ""}
          />
        </button>
      </div>

      {/* Details */}
      <div className="pt-5">
        <h3
          className={`${cormorant.className} min-w-0 truncate text-[clamp(1.6rem,2vw,2.2rem)] font-medium leading-[1.05] transition-colors duration-300 group-hover:text-[var(--primary)]`}
        >
          {room.name}
        </h3>

        <p className="truncate text-xs leading-6 text-[var(--foreground)]/55">
          {room.description}
        </p>

        {/* Room Features */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-3 border-b border-[var(--border)] pb-5 text-[10px] text-[var(--foreground)]/60">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <Users size={13} className="text-[var(--primary)]" />
              {copy.guests(room.guests)}
            </span>

            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <BedDouble size={13} className="text-[var(--primary)]" />
              {room.beds}
            </span>
          </div>

          <span className="flex items-center gap-1.5 whitespace-nowrap">
            <MapPin size={13} className="text-[var(--primary)]" />
            {room.location}
          </span>
        </div>

        {/* Price + Rating */}
        <div className="flex items-end justify-between gap-3">
          <div className="flex items-baseline gap-1.5">
            <span
              className={`${cormorant.className} text-3xl font-semibold sm:text-4xl`}
            >
              {formatCurrency(room.price)}
            </span>

            <span className="text-[10px] text-[var(--foreground)]/50">
              {copy.perNight}
            </span>
          </div>

          <div className="flex items-center gap-1.5 pb-1">
            <Star
              size={13}
              fill="currentColor"
              className="text-[var(--primary)]"
            />
            <span className="text-xs font-medium">{rating.toFixed(1)}</span>
          </div>
        </div>
      </div>

      {/* Full Card Navigation */}
      <Link
        href={href}
        aria-label={linkLabel}
        className="absolute inset-0 z-10 rounded-[24px] lg:rounded-[30px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
      />
    </article>
  );
}
