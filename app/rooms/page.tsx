import type { Metadata } from "next";
import { Suspense } from "react";

import { BRAND_NAME } from "@/app/lib/brand";
import { absoluteUrl, breadcrumbJsonLd, truncateAtWord } from "@/app/lib/seo";
import JsonLd from "@/app/components/JsonLd";
import { homeNavLink } from "@/app/data/navigationData";
import {
  rooms,
  roomsHero,
  roomsCollectionContent,
  roomCategories,
} from "@/app/data/roomsPageData";

import RoomsHero from "@/app/rooms/_components/RoomsHero";
import RoomCollection from "@/app/rooms/_components/RoomCollection";
import RoomCollectionFromUrl from "@/app/rooms/_components/RoomCollectionFromUrl";
import GuestExperience from "@/app/rooms/_components/GuestExperience";
import { EMPTY_ROOM_SEARCH } from "@/app/rooms/_lib/roomSearch";

// ============================================================
// ROOMS PAGE — SEO CONTENT DERIVED FROM EXISTING DATA
// ============================================================

const PATH = "/rooms";
const pageTitle = `${roomsHero.title} | ${BRAND_NAME}`;

const locations = [...new Set(rooms.map((room) => room.location))].join(", ");

// Kept within the ~160 characters search engines show
const roomsDescription = truncateAtWord(
  `${roomsCollectionContent.heading}. Explore ${roomsHero.title.toLowerCase()} across ${roomCategories.join(", ")}, with stays in ${locations}.`,
);

// ============================================================
// ROOMS PAGE — STRUCTURED DATA
// ============================================================

const roomsStructuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${absoluteUrl(PATH)}#webpage`,
  name: roomsHero.title,
  description: roomsDescription,
  url: absoluteUrl(PATH),
  isPartOf: {
    "@id": `${absoluteUrl("/")}#website`,
  },
  mainEntity: {
    "@type": "ItemList",
    "@id": `${absoluteUrl(PATH)}#room-collection`,
    name: roomsCollectionContent.heading,
    numberOfItems: rooms.length,
    itemListElement: rooms.map((room, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Thing",
        name: room.name,
        description: room.description,
        category: room.category,
        url: absoluteUrl(`${PATH}/${room.id}`),
      },
    })),
  },
};

const breadcrumbs = breadcrumbJsonLd([
  { name: homeNavLink.name, path: homeNavLink.href },
  { name: roomsHero.title, path: PATH },
]);

// ============================================================
// ROOMS PAGE — METADATA
// ============================================================

export const metadata: Metadata = {
  alternates: {
    canonical: PATH,
  },

  title: { absolute: pageTitle },

  description: roomsDescription,

  openGraph: {
    type: "website",
    url: PATH,
    title: pageTitle,
    description: roomsDescription,
    images: [
      {
        url: roomsHero.image,
        alt: roomsHero.imageAlt,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: roomsDescription,
    images: [roomsHero.image],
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

// ============================================================
// ROOMS PAGE
// ============================================================

/**
 * Rooms & Suites. Hero and guest stories are Server Components; the room
 * collection is a client island because it filters by the home-page
 * search in the URL. While that search can't be read (prerendering), the
 * fallback renders the full, unfiltered collection so the HTML already
 * lists every room.
 */
export default function RoomsPage() {
  return (
    <main>
      <JsonLd data={roomsStructuredData} />
      <JsonLd data={breadcrumbs} />

      <RoomsHero />

      <Suspense fallback={<RoomCollection search={EMPTY_ROOM_SEARCH} />}>
        <RoomCollectionFromUrl />
      </Suspense>

      <GuestExperience />
    </main>
  );
}
