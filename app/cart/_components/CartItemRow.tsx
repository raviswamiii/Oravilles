import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  BedDouble,
  CalendarDays,
  MapPin,
  Trash2,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { cartPageContent, stayUnits } from "@/app/data/cartData";
import { formatCurrency } from "@/app/components/Currency";
import { plural, type CartItem } from "@/app/lib/cart";
import { formatStayDate } from "@/app/lib/stayDates";
import { getEditStayHref } from "@/app/cart/_lib/cartStays";

type CartItemRowProps = {
  item: CartItem;
  /** Why the stay can't be booked as it is, or "". */
  issue: string;
  onRemove: (id: string) => void;
};

const { items: text } = cartPageContent;

const formatDate = (date: string) => (date ? formatStayDate(date) : "");

/** Icon + small caps label + value, one cell of the stay details grid. */
function StayDetail({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon size={15} className="mt-0.5 shrink-0 text-[var(--primary)]" />
      <div>
        <p className="text-[9px] uppercase tracking-wider text-[var(--muted)]">
          {label}
        </p>
        <p className="mt-1 text-xs">{children}</p>
      </div>
    </div>
  );
}

/**
 * One stay in the cart: photo, name, location, dates, party, price and
 * any availability problem. Image and name open the room page with the
 * stay filled in. Stateless.
 */
export default function CartItemRow({ item, issue, onRemove }: CartItemRowProps) {
  const editHref = getEditStayHref(item);

  return (
    <article className="grid grid-cols-1 gap-5 border-b border-[var(--border)] pb-7 sm:grid-cols-[190px_1fr] sm:gap-7">
      {/* ROOM IMAGE */}
      <Link
        href={editHref}
        className="group relative block h-[220px] overflow-hidden rounded-[20px] bg-[var(--surface)] sm:h-[190px]"
      >
        <Image
          src={item.image}
          alt={item.roomName}
          fill
          sizes="(min-width: 640px) 190px, 94vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>

      {/* ROOM INFORMATION */}
      <div className="flex min-w-0 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <Link
                href={editHref}
                className={`${cormorant.className} block text-3xl leading-tight transition-colors hover:text-[var(--primary)] sm:text-4xl`}
              >
                {item.roomName}
              </Link>

              <p className="mt-2 flex items-center gap-2 text-[10px] text-[var(--muted)]">
                <MapPin size={12} />
                {item.location}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onRemove(item.id)}
              aria-label={text.removeLabel(item.roomName)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)]"
            >
              <Trash2 size={14} />
            </button>
          </div>

          {/* BOOKING DETAILS */}
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5">
            <StayDetail icon={CalendarDays} label={text.checkIn}>
              {formatDate(item.checkIn)}
            </StayDetail>

            <StayDetail icon={CalendarDays} label={text.checkOut}>
              {formatDate(item.checkOut)}
            </StayDetail>

            <StayDetail icon={Users} label={text.guests}>
              {plural(item.adults, stayUnits.adult)}
              {item.children > 0
                ? `, ${plural(item.children, stayUnits.child)}`
                : ""}
            </StayDetail>

            <StayDetail icon={BedDouble} label={text.roomsAndNights}>
              {plural(item.rooms, stayUnits.room)}
              {" · "}
              {plural(item.nights, stayUnits.night)}
            </StayDetail>
          </div>
        </div>

        {/* ITEM PRICE */}
        <div className="mt-6 flex items-end justify-between border-t border-[var(--border)] pt-4">
          <div>
            <p className="text-[9px] uppercase tracking-wider text-[var(--muted)]">
              {formatCurrency(item.pricePerNight)} {text.perRoomNight}
            </p>

            <p className="mt-1 text-[9px] text-[var(--muted)]">
              {plural(item.rooms, stayUnits.room)} ×{" "}
              {plural(item.nights, stayUnits.night)}
            </p>
          </div>

          <p className={`${cormorant.className} text-3xl`}>
            {formatCurrency(item.totalPrice)}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          {issue ? (
            <p role="alert" className="text-[10px] leading-[1.7] text-red-500">
              {issue}
            </p>
          ) : (
            <span />
          )}

          <Link
            href={editHref}
            className="text-[9px] uppercase tracking-[0.15em] text-[var(--primary)] underline-offset-4 hover:underline"
          >
            {text.editStay}
          </Link>
        </div>
      </div>
    </article>
  );
}
