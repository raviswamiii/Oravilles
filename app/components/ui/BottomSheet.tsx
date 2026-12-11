"use client";

import type { ReactNode, Ref } from "react";
import { cormorant } from "@/app/lib/fonts";
import { useEscapeKey } from "@/app/hooks/useEscapeKey";

export type BottomSheetProps = {
  open: boolean;
  /** Called on Escape, on the close button and on a click on the overlay. */
  onClose: () => void;
  /** Accessible name of the dialog. */
  label: string;
  /** Serif heading in the sheet header. */
  title: ReactNode;
  /** Small line under the title. */
  description?: ReactNode;
  /** Accessible name of the × button. */
  closeLabel?: string;
  /** Pinned below the scroll area (e.g. the main action). */
  footer?: ReactNode;
  /** Extra classes for the overlay, e.g. `lg:hidden` for a phone-only sheet. */
  className?: string;
  /** Ref to the dialog panel, e.g. for a parent's click-outside check. */
  panelRef?: Ref<HTMLDivElement>;
  children: ReactNode;
};

/**
 * A modal sheet that slides up from the bottom of the screen.
 *
 * Stateless: the parent owns `open`. The body is a flex column capped at
 * 90dvh so the header and footer stay put while the middle scrolls. That
 * scroll area uses `overscroll-behavior: contain`, and the dialog is
 * `aria-modal`; useSmoothScroll checks both and leaves the wheel alone
 * here so the sheet scrolls natively.
 */
export default function BottomSheet({
  open,
  onClose,
  label,
  title,
  description,
  closeLabel = "Close",
  footer,
  className = "",
  panelRef,
  children,
}: BottomSheetProps) {
  useEscapeKey(open, onClose);

  if (!open) return null;

  return (
    <div
      className={`${className} fixed inset-0 z-[200] flex items-end bg-[var(--foreground)]/40 backdrop-blur-sm`}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(event) => event.stopPropagation()}
        className="flex w-full max-h-[90dvh] flex-col overflow-hidden rounded-t-[30px] border-t border-[rgb(var(--glass-border)/0.5)] bg-[rgb(var(--glass))] text-[var(--glass-text)] shadow-xl transition-colors duration-500 animate-[slideUp_0.3s_ease-out]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4">
          <div>
            <p
              className={`${cormorant.className} text-2xl font-semibold text-[var(--foreground)]`}
            >
              {title}
            </p>
            {description && (
              <p className="mt-1 text-xs text-[var(--foreground)]/60">
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--background)] text-[var(--foreground)] text-xl hover:brightness-95"
            aria-label={closeLabel}
          >
            ×
          </button>
        </div>

        {/* Scroll area */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-5">
          {children}
        </div>

        {footer && (
          <div className="border-t border-[var(--border)] bg-[var(--surface)] px-5 py-4 pb-[max(16px,env(safe-area-inset-bottom))]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
