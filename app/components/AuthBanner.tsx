"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CheckCircle2, X } from "lucide-react";
import { AUTH_FLASH_EVENT, takeAuthFlash } from "@/app/lib/auth";

const AUTO_HIDE_MS = 6000;

/**
 * One-time sign-in / sign-up / sign-out message under the navbar. Owns the
 * message text; picks it up after navigation or when one is raised, and
 * hides itself after a few seconds.
 */
const AuthBanner = () => {
  const pathname = usePathname();
  const [message, setMessage] = useState<string | null>(null);

  // Pick up a waiting message after navigation or when one is raised
  useEffect(() => {
    const showFlash = () => {
      const flash = takeAuthFlash();
      if (flash) setMessage(flash);
    };

    showFlash();
    window.addEventListener(AUTH_FLASH_EVENT, showFlash);

    return () => window.removeEventListener(AUTH_FLASH_EVENT, showFlash);
  }, [pathname]);

  useEffect(() => {
    if (!message) return;

    const timer = window.setTimeout(() => setMessage(null), AUTO_HIDE_MS);
    return () => window.clearTimeout(timer);
  }, [message]);

  if (!message) return null;

  return (
    <div className="px-[3vw] pt-4 sm:px-[4vw] md:px-[6vw] lg:px-[8vw] xl:px-[10vw]">
      <div
        role="status"
        className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--primary)]/20 bg-[var(--surface)] px-5 py-3.5 text-xs text-[var(--foreground)] shadow-sm"
      >
        <span className="flex items-center gap-3">
          <CheckCircle2
            size={17}
            strokeWidth={1.6}
            className="shrink-0 text-[var(--primary)]"
          />
          {message}
        </span>

        <button
          type="button"
          onClick={() => setMessage(null)}
          aria-label="Dismiss message"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--foreground)]/50 transition hover:bg-[var(--background)] hover:text-[var(--primary)]"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};

export default AuthBanner;
