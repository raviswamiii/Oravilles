"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Palette, Check, ChevronDown } from "lucide-react";
import { useEscapeKey } from "@/app/hooks/useEscapeKey";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  THEMES as themes,
} from "@/app/data/themesData";

// The active theme lives on <html data-theme>, set before paint by the
// script in layout.tsx. Reading it as an external store keeps the picker
// in sync without a setState-in-effect, and the server snapshot keeps
// hydration stable.
const subscribeToTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
};
const readTheme = () => document.documentElement.dataset.theme ?? DEFAULT_THEME;
const readServerTheme = () => DEFAULT_THEME;

// Switches the theme and remembers it. Changing the attribute re-renders
// the picker through the store subscription above.
const applyTheme = (theme: string) => {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(THEME_STORAGE_KEY, theme);
};

export default function ChangeTheme() {
  const selected = useSyncExternalStore(
    subscribeToTheme,
    readTheme,
    readServerTheme,
  );
  const [open, setOpen] = useState(false);
  const themeRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEscapeKey(open, () => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        themeRef.current &&
        !themeRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={themeRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={`Change colour theme (current: ${
          themes.find((theme) => theme.id === selected)?.name ?? "Warm Earth"
        })`}
        aria-haspopup="true"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2 py-1 lg:px-4 lg:py-2 text-[var(--foreground)]"
      >
        <Palette size={18} aria-hidden="true" />
        <ChevronDown size={16} aria-hidden="true" />
      </button>

      {open && (
        // Compact on phones, roomier from sm
        <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-xl sm:mt-3 sm:w-64 sm:p-3">
          <p className="mb-1.5 px-2.5 pt-1 text-xs font-semibold text-[var(--foreground)] sm:mb-3 sm:px-2 sm:pt-0 sm:text-sm">
            Choose your theme
          </p>

          <div className="space-y-0.5 sm:space-y-1">
            {themes.map((theme) => (
              <button
                key={theme.id}
                type="button"
                aria-pressed={selected === theme.id}
                onClick={() => {
                  applyTheme(theme.id);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-xl px-2.5 py-2.5 text-xs text-[var(--foreground)] transition hover:bg-[var(--background)] sm:px-3 sm:py-3 sm:text-sm"
              >
                <span className="flex items-center gap-2.5 sm:gap-3">
                  <span
                    className="h-4 w-4 rounded-full border sm:h-5 sm:w-5"
                    style={{ backgroundColor: theme.color }}
                  />
                  {theme.name}
                </span>

                {selected === theme.id && (
                  <Check className="h-4 w-4 sm:h-[17px] sm:w-[17px]" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
