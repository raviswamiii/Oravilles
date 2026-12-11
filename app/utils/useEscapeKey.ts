"use client";

import { useEffect, useRef } from "react";

type EscapeHandler = { current: () => void };

// Open popups, most recently opened last. Esc only closes the top one,
// so a gallery opened over a page doesn't also close the page's menus.
const escapeStack: EscapeHandler[] = [];

const handleDocumentKeyDown = (event: KeyboardEvent) => {
  if (event.key !== "Escape") return;

  const topHandler = escapeStack[escapeStack.length - 1];
  if (!topHandler) return;

  event.preventDefault();
  topHandler.current();
};

/**
 * Calls `onEscape` when the Escape key is pressed while `isActive` is true.
 */
export function useEscapeKey(isActive: boolean, onEscape: () => void) {
  const handlerRef = useRef(onEscape);

  useEffect(() => {
    handlerRef.current = onEscape;
  });

  useEffect(() => {
    if (!isActive) return;

    const handler: EscapeHandler = {
      current: () => handlerRef.current(),
    };

    escapeStack.push(handler);

    if (escapeStack.length === 1) {
      document.addEventListener("keydown", handleDocumentKeyDown);
    }

    return () => {
      const index = escapeStack.indexOf(handler);
      if (index !== -1) escapeStack.splice(index, 1);

      if (escapeStack.length === 0) {
        document.removeEventListener("keydown", handleDocumentKeyDown);
      }
    };
  }, [isActive]);
}
