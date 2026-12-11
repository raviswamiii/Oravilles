"use client";

import { useEffect, useRef, useState } from "react";
import { Palette, Check, ChevronDown } from "lucide-react";
import { useEscapeKey } from "@/app/utils/useEscapeKey";

const themes = [
  { id: "earth", name: "Warm Earth", color: "#7b4d31" },
  { id: "ocean", name: "Ocean Blue", color: "#3562b0" },
  { id: "forest", name: "Forest Green", color: "#4d6752" },
  { id: "purple", name: "Royal Purple", color: "#704c9e" },
  { id: "rose", name: "Rose Pink", color: "#9d404d" },
  { id: "dark", name: "Midnight Dark", color: "#d19b65" },
];

export default function ChangeTheme() {
  const [selected, setSelected] = useState("earth");
  const [open, setOpen] = useState(false);
  const themeRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEscapeKey(open, () => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  });

  useEffect(() => {
    const saved = localStorage.getItem("website-theme") || "earth";

    const validThemes = themes.map((theme) => theme.id);
    const activeTheme = validThemes.includes(saved) ? saved : "earth";

    setSelected(activeTheme);
  }, []);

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

  const changeTheme = (theme: string) => {
    setSelected(theme);
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("website-theme", theme);
  };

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
        <div className="absolute right-0 top-full z-50 mt-3 w-64 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-xl">
          <p className="mb-3 px-2 text-sm font-semibold text-[var(--foreground)]">
            Choose your theme
          </p>

          <div className="space-y-1">
            {themes.map((theme) => (
              <button
                key={theme.id}
                type="button"
                aria-pressed={selected === theme.id}
                onClick={() => {
                  changeTheme(theme.id);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm text-[var(--foreground)] transition hover:bg-[var(--background)]"
              >
                <span className="flex items-center gap-3">
                  <span
                    className="h-5 w-5 rounded-full border"
                    style={{ backgroundColor: theme.color }}
                  />
                  {theme.name}
                </span>

                {selected === theme.id && <Check size={17} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
