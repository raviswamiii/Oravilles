"use client";

import { useEffect } from "react";

// How much of the remaining distance is covered per 60fps frame (0–1).
// Lower = softer, longer glide.
const EASE_PER_FRAME = 0.1;

// Pixels per "line" for mice that report wheel steps in lines (Firefox)
const LINE_HEIGHT = 16;

const isScrollable = (el: Element, deltaY: number) => {
  const style = getComputedStyle(el);
  if (!/(auto|scroll|overlay)/.test(style.overflowY)) return false;
  if (el.scrollHeight <= el.clientHeight) return false;

  // overscroll-behavior: contain/none means the wheel must never reach the
  // page, even once this area hits its end
  if (style.overscrollBehaviorY !== "auto") return true;

  // Only counts if it can still move in this direction; at its end the
  // wheel should carry on to the page, like native scrolling
  return deltaY > 0
    ? el.scrollTop + el.clientHeight < el.scrollHeight - 1
    : el.scrollTop > 0;
};

const insideScrollableArea = (target: EventTarget | null, deltaY: number) => {
  let el = target instanceof Element ? target : null;

  while (el && el !== document.body && el !== document.documentElement) {
    if (
      el.hasAttribute("data-native-scroll") ||
      // Open modals (filters, menu, popups) own the wheel; the page behind
      // them should not glide
      el.getAttribute("aria-modal") === "true" ||
      isScrollable(el, deltaY)
    ) {
      return true;
    }
    el = el.parentElement;
  }

  return false;
};

const pageIsLocked = () =>
  getComputedStyle(document.body).overflow === "hidden" ||
  getComputedStyle(document.documentElement).overflow === "hidden";

/**
 * Smooth, eased scrolling for mouse wheels and trackpads across the site.
 * Touch scrolling, keyboard, scrollbar dragging and in-page jumps stay native.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let current = window.scrollY;
    let target = current;
    let lastSetY = current;
    let frame = 0;
    let lastTime = 0;

    const maxScroll = () =>
      document.documentElement.scrollHeight - window.innerHeight;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const tick = (time: number) => {
      // Something else moved the page (keyboard, scrollbar, a jump to the
      // top on navigation): follow it instead of fighting it
      if (Math.abs(window.scrollY - lastSetY) > 2) {
        current = target = window.scrollY;
        stop();
        return;
      }

      const elapsed = lastTime ? time - lastTime : 16.7;
      lastTime = time;

      const ease = 1 - Math.pow(1 - EASE_PER_FRAME, elapsed / 16.7);
      current += (target - current) * ease;

      if (Math.abs(target - current) < 0.5) current = target;

      window.scrollTo({ top: current, behavior: "instant" });
      lastSetY = window.scrollY;

      if (current === target) {
        stop();
        return;
      }

      frame = requestAnimationFrame(tick);
    };

    const onWheel = (event: WheelEvent) => {
      if (reduceMotion.matches) return;
      // Pinch-zoom and sideways scrolling (carousels) stay native
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        return;
      }
      if (pageIsLocked()) return;
      if (insideScrollableArea(event.target, event.deltaY)) return;

      event.preventDefault();

      const step =
        event.deltaMode === 1
          ? event.deltaY * LINE_HEIGHT
          : event.deltaMode === 2
            ? event.deltaY * window.innerHeight
            : event.deltaY;

      // Start from where the page really is if nothing is gliding
      if (!frame) current = target = lastSetY = window.scrollY;

      target = Math.min(Math.max(target + step, 0), maxScroll());

      if (!frame) {
        lastTime = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", onWheel);
      stop();
    };
  }, []);
}
