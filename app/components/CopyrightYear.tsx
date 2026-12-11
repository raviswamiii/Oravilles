"use client";

import { useCurrentYear } from "@/app/hooks/useCurrentYear";

/**
 * Renders the current year as plain text. A tiny client island so the
 * surrounding footer markup can stay static.
 */
export default function CopyrightYear() {
  return <>{useCurrentYear()}</>;
}
