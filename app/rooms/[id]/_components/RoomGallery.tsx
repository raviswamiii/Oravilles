"use client";

import { useState } from "react";
import Image from "next/image";
import { Images } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";
import PhotoLightbox from "@/app/rooms/[id]/_components/PhotoLightbox";

const { gallery, roomExperience } = detailedRoomPageContent;

// The cover photo is the page's LCP element on every screen size. Both
// copies (phone tile, desktop feature) share one `sizes` so the browser
// picks the same file for both and downloads it once.
const COVER_SIZES = "(min-width: 1024px) 50vw, 94vw";

const GRID_TILE =
  "group relative min-h-0 overflow-hidden rounded-[24px]";
const GRID_PHOTO =
  "object-cover transition-transform duration-1000 group-hover:scale-[1.05]";

type RoomGalleryProps = {
  roomName: string;
  /** At least one photo; the first is the cover. */
  photos: string[];
};

/**
 * Room tour: one tappable cover on phones/tablets, an editorial four-photo
 * grid on desktop. Owns which photo the full-screen viewer opens on
 * (null = viewer closed).
 */
export default function RoomGallery({ roomName, photos }: RoomGalleryProps) {
  const [viewerPhoto, setViewerPhoto] = useState<number | null>(null);

  // Rooms with fewer than four photos repeat the cover in the grid
  const photoAt = (index: number) => photos[index] || photos[0];

  // A repeated tile opens the viewer on the last real photo
  const openViewer = (index: number) =>
    setViewerPhoto(Math.min(index, photos.length - 1));

  return (
    <>
      <section className="py-4 lg:flex lg:min-h-0 lg:flex-col lg:py-6 border-b border-[var(--border)]">
        <div className="lg:flex lg:min-h-0 lg:flex-col">
          {/* MOBILE / TABLET: ONE COVER PHOTO */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => openViewer(0)}
              className="group relative block h-[var(--hero-media-h-plain)] w-full overflow-hidden rounded-[20px] text-left"
            >
              <Image
                src={photos[0]}
                alt={gallery.mainAlt(roomName)}
                fill
                sizes={COVER_SIZES}
                loading="eager"
                fetchPriority="high"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />

              <span className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

              <span className="absolute bottom-4 right-4 rounded-lg bg-[#292929]/80 px-3 py-2 text-[11px] font-medium tracking-wide text-white backdrop-blur-sm">
                <Images size={13} className="mr-2 inline-block" strokeWidth={1.5} />
                1 / {photos.length}
              </span>
            </button>
          </div>

          {/* DESKTOP: EDITORIAL GRID */}
          <div className="hidden lg:grid lg:h-[640px] lg:min-h-[360px] lg:grid-cols-12 lg:grid-rows-2 lg:gap-4">
            {/* FEATURED PHOTO */}
            <button
              type="button"
              onClick={() => openViewer(0)}
              className={`${GRID_TILE} text-left lg:col-span-7 lg:row-span-2`}
            >
              <Image
                src={photos[0]}
                alt={gallery.mainAlt(roomName)}
                fill
                sizes={COVER_SIZES}
                loading="eager"
                fetchPriority="high"
                className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
              />

              <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

              <span className="absolute bottom-10 left-10 block text-white">
                <span
                  className={`${cormorant.className} block max-w-[450px] text-6xl leading-[1.05]`}
                >
                  {roomExperience.galleryHeading}
                </span>
              </span>
            </button>

            {/* SECOND PHOTO */}
            <button
              type="button"
              onClick={() => openViewer(1)}
              className={`${GRID_TILE} lg:col-span-5`}
            >
              <Image
                src={photoAt(1)}
                alt={gallery.interiorAlt(roomName)}
                fill
                sizes="35vw"
                className={GRID_PHOTO}
              />
            </button>

            {/* THIRD PHOTO */}
            <button
              type="button"
              onClick={() => openViewer(2)}
              className={`${GRID_TILE} lg:col-span-3`}
            >
              <Image
                src={photoAt(2)}
                alt={gallery.detailsAlt(roomName)}
                fill
                sizes="21vw"
                className={GRID_PHOTO}
              />
            </button>

            {/* FOURTH PHOTO / GALLERY BUTTON */}
            <div className="relative min-h-0 overflow-hidden rounded-[24px] lg:col-span-2">
              <button
                type="button"
                onClick={() => openViewer(3)}
                className="group absolute inset-0"
              >
                <Image
                  src={photoAt(3)}
                  alt={gallery.additionalAlt(roomName)}
                  fill
                  sizes="14vw"
                  className={GRID_PHOTO}
                />

                <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/40" />

                <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white">
                  <Images size={22} strokeWidth={1.3} />
                  <span className="text-[9px] uppercase tracking-[0.16em]">
                    {gallery.viewGallery}
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {viewerPhoto !== null && (
        <PhotoLightbox
          roomName={roomName}
          photos={photos}
          initialIndex={viewerPhoto}
          onClose={() => setViewerPhoto(null)}
        />
      )}
    </>
  );
}
