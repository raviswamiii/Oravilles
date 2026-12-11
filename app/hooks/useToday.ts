"use client";

import { useSyncExternalStore } from "react";
import { toISODate } from "@/app/lib/stayDates";

// The date never "changes" while a page is open in a way worth re-rendering
// for, so there is nothing to subscribe to
const subscribe = () => () => {};

const getToday = () => toISODate(new Date());

// The server cannot know the visitor's time zone, so it renders "" and the
// browser fills in its local date during hydration (no mismatch, no effect)
const getServerToday = () => "";

/**
 * The visitor's local date as "YYYY-MM-DD", or "" during server rendering
 * and hydration. Treat "" as "not known yet" (e.g. keep dates disabled).
 */
export function useToday(): string {
  return useSyncExternalStore(subscribe, getToday, getServerToday);
}
