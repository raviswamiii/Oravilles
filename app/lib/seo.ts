import { SITE_URL } from "@/app/lib/site";

/** Turns a site path ("/rooms/1") or remote URL into an absolute URL. */
export const absoluteUrl = (pathOrUrl: string) =>
  pathOrUrl.startsWith("http")
    ? pathOrUrl
    : new URL(pathOrUrl, SITE_URL).toString();

/**
 * Shortens text for a meta description without cutting a word in half.
 * Search engines show roughly 155–160 characters.
 */
export const truncateAtWord = (text: string, max = 160) => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;

  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const trimmed = (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(
    /[\s,;:.–—-]+$/,
    "",
  );
  return `${trimmed}…`;
};

/** schema.org BreadcrumbList for a page's trail, e.g. Home › Rooms › Suite. */
export const breadcrumbJsonLd = (
  trail: { name: string; path: string }[],
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: absoluteUrl(crumb.path),
  })),
});
