// Colour themes offered by the theme picker. Each id matches a
// `[data-theme="…"]` block in globals.css.
export const THEMES = [
  { id: "earth", name: "Warm Earth", color: "#7b4d31" },
  { id: "ocean", name: "Ocean Blue", color: "#3562b0" },
  { id: "forest", name: "Forest Green", color: "#4d6752" },
  { id: "purple", name: "Royal Purple", color: "#704c9e" },
  { id: "rose", name: "Rose Pink", color: "#9d404d" },
  { id: "dark", name: "Midnight Dark", color: "#d19b65" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

export const DEFAULT_THEME: ThemeId = "earth";

// localStorage key that remembers the visitor's choice
export const THEME_STORAGE_KEY = "website-theme";
