// Site navigation and footer content. Icons and styling live in the
// components; everything a hotel would want to rename lives here.

export type NavLink = {
  name: string;
  href: string;
};

export type SocialLink = NavLink & {
  /** Matches an icon in the Footer's icon map. */
  platform: "facebook" | "instagram" | "x";
};

// =========================================================
// NAVBAR
// =========================================================

export const homeNavLink: NavLink = { name: "Home", href: "/" };

/** Main pages: shown in the header on desktop, in the drawer below lg. */
export const primaryNavLinks: NavLink[] = [
  { name: "Rooms", href: "/rooms" },
  { name: "About Us", href: "/about-us" },
  { name: "Contact Us", href: "/contact-us" },
  { name: "Blogs", href: "/blogs" },
];

/** Always in the drawer, after the main pages. */
export const accountNavLinks: NavLink[] = [
  { name: "Wishlist", href: "/wishlist" },
  { name: "Cart", href: "/cart" },
];

export const signedInNavLink: NavLink = {
  name: "My Bookings",
  href: "/bookings",
};

export const signedOutNavLink: NavLink = { name: "Login", href: "/sign-in" };

export const navbarContent = {
  greeting: "Hi,",
  openMenuLabel: "Open navigation menu",
  closeMenuLabel: "Close navigation menu",
  drawerLabel: "Main navigation",
  signedInAs: "Signed in as",
  signOut: "Sign out",
  signedOutMessage: "You have been signed out.",
};

// =========================================================
// FOOTER
// =========================================================

export const footerQuickLinks: NavLink[] = [
  homeNavLink,
  ...primaryNavLinks,
];

export const footerSupportLinks: NavLink[] = [
  { name: "FAQs", href: "/faqs" },
  { name: "Booking Guide", href: "/booking-guide" },
  { name: "Terms & Conditions", href: "/terms-and-conditions" },
];

export const footerSocialLinks: SocialLink[] = [
  { name: "Facebook", href: "https://facebook.com", platform: "facebook" },
  { name: "Instagram", href: "https://instagram.com", platform: "instagram" },
  { name: "X", href: "https://x.com", platform: "x" },
];

export const footerLegalLink: NavLink = {
  name: "Privacy Policy",
  href: "/privacy-policy",
};

export const footerContent = {
  tagline: "Live Beautiful, Live Extraordinary.",
  quickLinksHeading: "Quick Links",
  supportHeading: "Support",
  socialHeading: "Follow Us",
  rightsReserved: "All rights reserved.",
};
