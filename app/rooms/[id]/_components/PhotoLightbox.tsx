"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { useEscapeKey } from "@/app/hooks/useEscapeKey";
import { detailedRoomPageContent } from "@/app/data/roomDetailContentData";

const { gallery } = detailedRoomPageContent;

type PhotoLightboxProps = {
  roomName: string;
  photos: string[];
  /** Photo shown first. */
  initialIndex: number;
  onClose: () => void;
};

const ARROW_BUTTON =
  "absolute flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-white hover:text-black";

/**
 * Full-screen photo viewer with previous/next arrows and a thumbnail strip.
 * Owns the photo being shown. Mount it only while open: it locks page
 * scrolling, and Esc / ← / → close it or change the photo.
 */
export default function PhotoLightbox({
  roomName,
  photos,
  initialIndex,
  onClose,
}: PhotoLightboxProps) {
  const [activePhoto, setActivePhoto] = useState(initialIndex);
  const photoCount = photos.length;

  const showNext = () => setActivePhoto((current) => (current + 1) % photoCount);
  const showPrevious = () =>
    setActivePhoto((current) => (current - 1 + photoCount) % photoCount);

  useEscapeKey(true, onClose);

  // Arrow keys change the photo, and the page behind doesn't scroll
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        setActivePhoto((current) => (current + 1) % photoCount);
      } else if (event.key === "ArrowLeft") {
        setActivePhoto((current) => (current - 1 + photoCount) % photoCount);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [photoCount]);

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col overflow-hidden bg-[#171714] text-white"
      role="dialog"
      aria-modal="true"
      aria-label={gallery.dialogLabel(roomName)}
    >
      {/* HEADER */}
      <div className="flex shrink-0 items-center justify-between border-b border-white/15 px-5 py-4 sm:px-10">
        <div>
          <p className={`${cormorant.className} text-2xl`}>{roomName}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition hover:bg-white hover:text-black"
          aria-label={gallery.close}
        >
          <X size={19} />
        </button>
      </div>

      {/* GALLERY CONTENT */}
      <div className="flex min-h-0 flex-1 flex-col items-center px-5 py-4 sm:px-10 sm:py-5">
        {/* MAIN IMAGE: shrinks to fit the space, keeping its shape */}
        <div className="relative flex min-h-0 w-full max-w-[1150px] flex-1 items-center justify-center">
          <Image
            src={photos[activePhoto]}
            alt={gallery.photoAlt(roomName, activePhoto + 1)}
            width={1600}
            height={1067}
            sizes="(min-width: 1190px) 1150px, 100vw"
            className="block h-auto max-h-full w-auto max-w-full rounded-[16px] object-contain"
          />

          {photoCount > 1 && (
            <>
              <button
                type="button"
                onClick={showPrevious}
                aria-label={gallery.previous}
                className={`${ARROW_BUTTON} left-3 sm:left-5`}
              >
                <ChevronLeft size={22} />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label={gallery.next}
                className={`${ARROW_BUTTON} right-3 sm:right-5`}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>

        {/* PHOTO INFO */}
        <div className="mt-4 flex w-full max-w-[1150px] shrink-0 items-center justify-between">
          <p className="text-[9px] uppercase tracking-[0.17em] text-white/55">
            {roomName}
          </p>

          <p className="text-xs tabular-nums text-white/70">
            {activePhoto + 1} / {photoCount}
          </p>
        </div>

        {/* THUMBNAILS */}
        <div className="mt-4 flex w-full max-w-[1150px] shrink-0 justify-center gap-2 overflow-x-auto overflow-y-hidden pb-2">
          {photos.map((photo, index) => (
            <button
              key={`${photo}-${index}`}
              type="button"
              onClick={() => setActivePhoto(index)}
              aria-label={gallery.thumbnailLabel(index + 1, photoCount)}
              aria-current={activePhoto === index ? "true" : undefined}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-16 sm:w-24 ${
                activePhoto === index
                  ? "border-white opacity-100"
                  : "border-transparent opacity-45 hover:opacity-80"
              }`}
            >
              <Image
                src={photo}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
