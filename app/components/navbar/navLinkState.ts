import type { NavLink } from "@/app/data/navigationData";

/** A drawer entry; main pages are hidden from the drawer on desktop. */
export type DrawerLink = NavLink & { mainPage?: boolean };

/** A section stays highlighted on its detail pages, e.g. /rooms/2. */
export const isActiveLink = (pathname: string, href: string) =>
  href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);

/** "page" on the exact page, "true" inside its section, else nothing. */
export const getAriaCurrent = (pathname: string, href: string) =>
  pathname === href
    ? ("page" as const)
    : isActiveLink(pathname, href)
      ? ("true" as const)
      : undefined;

/** 0 → "01", 1 → "02", ... */
export const formatPosition = (index: number) =>
  String(index + 1).padStart(2, "0");
