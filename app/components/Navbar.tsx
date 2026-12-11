"use client";

import React, { useEffect, useRef, useState } from "react";
import { LogOut, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import ChangeTheme from "@/app/components/ChangeTheme";
import { setAuthFlash, signOut, useCurrentUser } from "@/app/utils/auth";
import { useEscapeKey } from "@/app/utils/useEscapeKey";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const currentUser = useCurrentUser();
  const firstName = currentUser?.name.split(" ")[0];

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close and hand focus back to the button that opened the menu
  const closeMenu = () => {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  };

  useEscapeKey(isMenuOpen, closeMenu);

  // Move focus into the drawer when it opens
  useEffect(() => {
    if (isMenuOpen) closeButtonRef.current?.focus({ preventScroll: true });
  }, [isMenuOpen]);

  // Keep Tab / Shift+Tab inside the open drawer
  const handleSidebarKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Tab" || !sidebarRef.current) return;

    const focusable = Array.from(
      sidebarRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
    ).filter((element) => element.getClientRects().length > 0);

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus({ preventScroll: true });
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus({ preventScroll: true });
    }
  };

  const handleSignOut = () => {
    signOut();
    setAuthFlash("You have been signed out.");
    closeMenu();
  };

  // Close sidebar whenever the route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Prevent background scrolling while sidebar is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const navigationLinks = [
    { name: "Home", href: "/" },
    { name: "Rooms", href: "/rooms", mainPage: true },
    { name: "About Us", href: "/about-us", mainPage: true },
    { name: "Contact Us", href: "/contact-us", mainPage: true },
    { name: "Blogs", href: "/blogs", mainPage: true },
    { name: "Wishlist", href: "/wishlist" },
    { name: "Cart", href: "/cart" },
    // Signed-in users see their bookings and get an account block with
    // Sign out instead of Login
    ...(currentUser
      ? [{ name: "My Bookings", href: "/bookings" }]
      : [{ name: "Login", href: "/sign-in" }]),
  ];

  // On desktop the main pages live in the header, so the drawer only shows
  // the remaining links; number those separately so they read 01, 02, 03...
  const desktopDrawerLinks = navigationLinks.filter((item) => !item.mainPage);

  const formatNumber = (position: number) =>
    String(position + 1).padStart(2, "0");

  // A section stays highlighted on its detail pages, e.g. /rooms/2
  const isActiveLink = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div data-site-header className="sticky top-0 z-40">
      {/* Main Navbar */}
      <div className="w-full border-b-[0.5px] border-[var(--primary)]/20 bg-[var(--background)]/85 text-sm backdrop-blur-xl">
        <div className="flex items-center justify-between px-[3vw] py-3 sm:px-[4vw] md:px-[6vw] lg:px-[8vw] xl:px-[10vw]">
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-[3vw] font-medium text-sm text-[var(--foreground)]">
            {[
              { name: "Rooms", href: "/rooms" },
              { name: "About Us", href: "/about-us" },
              { name: "Contact Us", href: "/contact-us" },
              { name: "Blogs", href: "/blogs" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={
                  pathname === item.href
                    ? "page"
                    : isActiveLink(item.href)
                      ? "true"
                      : undefined
                }
                className={`flex flex-col items-center gap-1 transition-colors duration-300 hover:text-[var(--primary)] ${
                  isActiveLink(item.href) ? "text-[var(--primary)]" : ""
                }`}
              >
                {item.name}

                <span
                  className={`h-[2px] w-1/2 rounded-md bg-[var(--primary)] transition-all duration-300 ${
                    isActiveLink(item.href) ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {firstName && (
              <span className="hidden max-w-[140px] truncate text-xs text-[var(--foreground)]/70 md:inline">
                Hi, {firstName}
              </span>
            )}

            <ChangeTheme />

            {/* Menu Button - Below LG Only */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--foreground)] transition-all duration-300 hover:bg-[var(--primary)]/10 hover:text-[var(--primary)]"
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
            >
              <Menu size={21} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <div
        // inert (not visibility) keeps the closed drawer out of Tab order,
        // so its links are focusable the moment it opens
        inert={!isMenuOpen}
        className={`fixed inset-0 z-50 transition-opacity duration-500 ${
          isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {/* Backdrop */}
        {/* Mouse-only: keyboard users close with the X button or Esc */}
        <button
          type="button"
          aria-hidden="true"
          tabIndex={-1}
          onClick={closeMenu}
          className="absolute inset-0 h-full w-full cursor-default bg-black/40 backdrop-blur-sm"
        />

        {/* Sidebar */}
        <aside
          ref={sidebarRef}
          id="navigation-sidebar"
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
          onKeyDown={handleSidebarKeyDown}
          className={`absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col overflow-y-auto bg-[var(--background)] text-[var(--foreground)] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[420px] ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Sidebar Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--primary)]/15 bg-[var(--background)]/95 px-6 py-5 backdrop-blur-xl">
            <Logo />

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--primary)]/20 text-[var(--foreground)] transition-all duration-300 hover:bg-[var(--primary)] hover:text-[var(--on-primary)]"
            >
              <X size={19} strokeWidth={1.5} />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-1 flex-col p-8">
            <p className="mb-10 text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--primary)]">
              Explore
            </p>

            <nav className="flex flex-col">
              {navigationLinks.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  tabIndex={isMenuOpen ? 0 : -1}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={
                    pathname === item.href
                      ? "page"
                      : isActiveLink(item.href)
                        ? "true"
                        : undefined
                  }
                  className={`group ${
                    item.mainPage ? "lg:hidden" : ""
                  } flex items-center justify-between border-b border-[var(--primary)]/15 py-6 transition-all duration-300 ${
                    isActiveLink(item.href)
                      ? "text-[var(--primary)]"
                      : "text-[var(--foreground)] hover:text-[var(--primary)]"
                  }`}
                >
                  <span className="flex items-center gap-5">
                    <span className="text-[10px] tracking-widest text-[var(--primary)]/60">
                      {/* Mobile shows every link; desktop hides the main pages */}
                      <span className="lg:hidden">{formatNumber(index)}</span>
                      {!item.mainPage && (
                        <span className="hidden lg:inline">
                          {formatNumber(desktopDrawerLinks.indexOf(item))}
                        </span>
                      )}
                    </span>

                    <span className="text-sm font-medium tracking-wide">
                      {item.name}
                    </span>
                  </span>

                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                    ↗
                  </span>
                </Link>
              ))}
            </nav>

            {/* Signed-in account */}
            {currentUser && (
              <div className="mt-10 rounded-2xl border border-[var(--primary)]/15 bg-[var(--surface)] p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--primary)]">
                  Signed in as
                </p>
                <p className="mt-3 truncate text-sm font-medium">
                  {currentUser.name}
                </p>
                <p className="mt-1 truncate text-xs text-[var(--foreground)]/55">
                  {currentUser.email}
                </p>

                <button
                  type="button"
                  onClick={handleSignOut}
                  tabIndex={isMenuOpen ? 0 : -1}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/25 px-4 py-2 text-xs font-medium transition-colors duration-300 hover:bg-[var(--primary)] hover:text-[var(--on-primary)]"
                >
                  <LogOut size={14} strokeWidth={1.6} />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Navbar;
