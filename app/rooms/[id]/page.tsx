import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { BRAND_NAME } from "@/app/lib/brand";
import { absoluteUrl, breadcrumbJsonLd, truncateAtWord } from "@/app/lib/seo";
import JsonLd from "@/app/components/JsonLd";
import { rooms, roomsHero } from "@/app/data/roomsPageData";
import { homeNavLink } from "@/app/data/navigationData";
import {
  findRoom,
  getRelatedRooms,
  getRoomPath,
  getRoomPhotos,
  type Room,
} from "@/app/rooms/[id]/_lib/room";
import { roomOfferJsonLd } from "@/app/rooms/[id]/_lib/roomJsonLd";

import RoomIntro from "@/app/rooms/[id]/_components/RoomIntro";
import RoomGallery from "@/app/rooms/[id]/_components/RoomGallery";
import RoomOverview from "@/app/rooms/[id]/_components/RoomOverview";
import RoomAmenities from "@/app/rooms/[id]/_components/RoomAmenities";
import GoodToKnow from "@/app/rooms/[id]/_components/GoodToKnow";
import BookingCard, {
  type BookingRoom,
} from "@/app/rooms/[id]/_components/BookingCard";
import BookingPanel from "@/app/rooms/[id]/_components/BookingPanel";
import RelatedRooms from "@/app/rooms/[id]/_components/RelatedRooms";
import type { RoomCardData as RelatedRoom } from "@/app/components/rooms/RoomCard";
import RoomReviews from "@/app/rooms/[id]/_components/RoomReviews";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return rooms.map((room) => ({
    id: String(room.id),
  }));
}

/** Meta description: the room's blurb plus where it is and who it sleeps. */
const getDescription = (room: Room) =>
  truncateAtWord(
    [
      room.description,
      room.location && `Discover this stay in ${room.location}.`,
      room.guests && `Accommodates up to ${room.guests} guests.`,
    ]
      .filter(Boolean)
      .join(" "),
  );

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const room = findRoom(id);

  // Prevent invalid room URLs from being indexed
  if (!room) {
    return {
      title: "Room Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${room.name} | ${room.location} | ${BRAND_NAME}`;
  const description = getDescription(room);
  const pageUrl = absoluteUrl(getRoomPath(room));
  const image = room.image ? absoluteUrl(room.image) : undefined;

  return {
    title: { absolute: title },
    description,

    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      type: "website",
      title,
      description,
      url: pageUrl,
      images: image ? [{ url: image, alt: room.name }] : [],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : [],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
  };
}

// Renders nothing; connection() marks a request-time hole in its own
// <Suspense>, so the rest of the page still prerenders into the shell
async function DynamicMarker() {
  await connection();
  return null;
}

// Only the fields each client island needs cross the server/client boundary
const toBookingRoom = (room: Room): BookingRoom => ({
  id: room.id,
  name: room.name,
  image: room.image,
  location: room.location,
  price: room.price,
  guests: room.guests,
  totalRooms: room.totalRooms,
});

const toRelatedRoom = (room: Room): RelatedRoom => ({
  id: room.id,
  name: room.name,
  image: room.image,
  tag: room.tag,
  description: room.description,
  guests: room.guests,
  beds: room.beds,
  location: room.location,
  price: room.price,
});

/**
 * Placeholder shown for the instant part of a navigation, until the room
 * named in the URL has rendered. Mirrors the title + gallery proportions
 * so the page doesn't jump.
 */
function RoomPageSkeleton() {
  return (
    <div aria-busy="true" className="min-h-[100svh] animate-pulse py-10">
      <div className="h-12 w-2/3 max-w-xl rounded-xl bg-[var(--border)]" />
      <div className="mt-4 h-4 w-1/3 max-w-xs rounded bg-[var(--border)]" />
      <div className="mt-8 h-[var(--hero-media-h-plain)] rounded-[24px] bg-[var(--border)] lg:h-[520px] lg:rounded-[30px]" />
    </div>
  );
}

/**
 * Room detail page. The URL-independent shell renders instantly; the room
 * itself is read from `params` inside a Suspense boundary (the pattern the
 * Next docs recommend for instant navigation with Cache Components).
 */
export default function RoomDetailPage({ params }: Props) {
  return (
    <main>
      <Suspense fallback={<RoomPageSkeleton />}>
        <RoomDetailContent params={params} />
      </Suspense>
    </main>
  );
}

/**
 * Everything that depends on the room id. Static sections are Server
 * Components; the gallery, booking card, suggestions grid and reviews are
 * client islands.
 */
async function RoomDetailContent({ params }: Props) {
  const { id } = await params;
  const room = findRoom(id);

  if (!room) {
    notFound();
  }

  const bookingRoom = toBookingRoom(room);

  const breadcrumbs = breadcrumbJsonLd([
    { name: homeNavLink.name, path: homeNavLink.href },
    { name: roomsHero.title, path: "/rooms" },
    { name: room.name, path: getRoomPath(room) },
  ]);

  return (
    <>
      <JsonLd data={roomOfferJsonLd(room, getDescription(room))} />
      <JsonLd data={breadcrumbs} />

      {/* On desktop, title + photo grid stay on the first screen: capped at
          the space under the navbar, the grid shrinks to fit long names */}
      <div className="lg:flex lg:max-h-[var(--below-nav-h)] lg:flex-col">
        <RoomIntro room={room} />

        <RoomGallery roomName={room.name} photos={getRoomPhotos(room)} />
      </div>

      {/* ROOM DETAILS + BOOKING */}
      <section className="grid grid-cols-1 gap-5 lg:gap-12 py-10 lg:grid-cols-[1fr_420px]">
        <div>
          <RoomOverview room={room} />
          <RoomAmenities />
          <GoodToKnow />
        </div>

        <aside className="lg:sticky lg:top-10 lg:self-start">
          {/* The search query is only known at request time; until then
              the card shows its default stay */}
          <Suspense fallback={<BookingCard room={bookingRoom} search={null} />}>
            <BookingPanel room={bookingRoom} />
          </Suspense>
        </aside>
      </section>

      <RelatedRooms rooms={getRelatedRooms(room).map(toRelatedRoom)} />

      <RoomReviews roomId={room.id} />

      <Suspense fallback={null}>
        <DynamicMarker />
      </Suspense>
    </>
  );
}
