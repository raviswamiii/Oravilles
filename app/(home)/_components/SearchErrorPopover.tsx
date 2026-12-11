"use client";

import { useEffect, useRef } from "react";
import { homeSearchData } from "@/app/data/homePageData";

type SearchErrorPopoverProps = {
  message: string;
  onDismiss: () => void;
  /** Off while the phone sheet is open (it shows the error inline instead). */
  dismissOnOutsideClick: boolean;
};

const text = homeSearchData.error;

/**
 * "Almost there!" card above the desktop search bar explaining why a
 * search can't run. Closes on its × or on any click outside it.
 */
export default function SearchErrorPopover({
  message,
  onDismiss,
  dismissOnOutsideClick,
}: SearchErrorPopoverProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dismissOnOutsideClick) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (!cardRef.current?.contains(event.target as Node)) onDismiss();
    };

    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [dismissOnOutsideClick, onDismiss]);

  return (
    <div
      ref={cardRef}
      role="alert"
      className="hidden lg:block fixed left-1/2 top-15 sm:top-17 z-[110] w-[calc(100%-2rem)] max-w-72 -translate-x-1/2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--foreground)] shadow-xl md:absolute md:bottom-full md:left-auto md:right-0 md:top-auto md:mb-3 md:w-auto md:max-w-none md:translate-x-0"
    >
      <div className="flex items-start gap-3">
        <div
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--primary)]/25 bg-[var(--primary)]/10 text-[var(--primary)]"
        >
          !
        </div>

        <div className="flex-1">
          <p className="text-sm font-semibold text-[var(--foreground)]">
            {text.title}
          </p>

          <p className="mt-1 text-xs leading-relaxed text-[var(--foreground)]/60">
            {message}
          </p>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[var(--foreground)]/50 transition hover:bg-[var(--background)] hover:text-[var(--foreground)]"
          aria-label={text.closeLabel}
        >
          ×
        </button>
      </div>
    </div>
  );
}
