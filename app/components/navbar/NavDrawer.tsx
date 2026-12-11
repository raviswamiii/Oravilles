"use client";

import { useRef, type KeyboardEvent, type RefObject } from "react";
import Link from "next/link";
import { LogOut, X } from "lucide-react";
import Logo from "@/app/components/Logo";
import type { CurrentUser } from "@/app/lib/auth";
import { navbarContent } from "@/app/data/navigationData";
import {
  formatPosition,
  getAriaCurrent,
  isActiveLink,
  type DrawerLink,
} from "@/app/components/navbar/navLinkState";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

type NavDrawerProps = {
  isOpen: boolean;
  pathname: string;
  links: DrawerLink[];
  currentUser: CurrentUser | null;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onNavigate: () => void;
  onSignOut: () => void;
};

/**
 * The slide-in navigation drawer: backdrop, numbered links and, when
 * signed in, an account card with Sign out. Open/closed state is owned by
 * Navbar; this component only keeps Tab focus trapped inside while open.
 */
export default function NavDrawer({
  isOpen,
  pathname,
  links,
  currentUser,
  closeButtonRef,
  onClose,
  onNavigate,
  onSignOut,
}: NavDrawerProps) {
  const sidebarRef = useRef<HTMLElement>(null);

  // On desktop the main pages live in the header, so the drawer only shows
  // the remaining links; number those separately so they read 01, 02, 03...
  const desktopDrawerLinks = links.filter((item) => !item.mainPage);

  // Keep Tab / Shift+Tab inside the open drawer
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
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

  return (
    <div
      // inert (not visibility) keeps the closed drawer out of Tab order,
      // so its links are focusable the moment it opens
      inert={!isOpen}
      className={`fixed inset-0 z-50 transition-opacity duration-500 ${
        isOpen ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {/* Backdrop. Mouse-only: keyboard users close with the X button or Esc */}
      <button
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/40 backdrop-blur-sm"
      />

      <aside
        ref={sidebarRef}
        id="navigation-sidebar"
        role="dialog"
        aria-modal="true"
        aria-label={navbarContent.drawerLabel}
        onKeyDown={handleKeyDown}
        className={`absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col overflow-y-auto bg-[var(--background)] text-[var(--foreground)] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[420px] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--primary)]/15 bg-[var(--background)]/95 px-6 py-5 backdrop-blur-xl">
          <Logo />

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={navbarContent.closeMenuLabel}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--primary)]/20 text-[var(--foreground)] transition-all duration-300 hover:bg-[var(--primary)] hover:text-[var(--on-primary)]"
          >
            <X size={19} strokeWidth={1.5} />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-1 flex-col p-8">
          <nav className="flex flex-col">
            {links.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                tabIndex={isOpen ? 0 : -1}
                onClick={onNavigate}
                aria-current={getAriaCurrent(pathname, item.href)}
                className={`group ${
                  item.mainPage ? "lg:hidden" : ""
                } flex items-center justify-between border-b border-[var(--primary)]/15 py-6 transition-all duration-300 ${
                  isActiveLink(pathname, item.href)
                    ? "text-[var(--primary)]"
                    : "text-[var(--foreground)] hover:text-[var(--primary)]"
                }`}
              >
                <span className="flex items-center gap-5">
                  <span className="text-[10px] tracking-widest text-[var(--primary)]/60">
                    {/* Mobile shows every link; desktop hides the main pages */}
                    <span className="lg:hidden">{formatPosition(index)}</span>
                    {!item.mainPage && (
                      <span className="hidden lg:inline">
                        {formatPosition(desktopDrawerLinks.indexOf(item))}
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
                {navbarContent.signedInAs}
              </p>
              <p className="mt-3 truncate text-sm font-medium">
                {currentUser.name}
              </p>
              <p className="mt-1 truncate text-xs text-[var(--foreground)]/55">
                {currentUser.email}
              </p>

              <button
                type="button"
                onClick={onSignOut}
                tabIndex={isOpen ? 0 : -1}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/25 px-4 py-2 text-xs font-medium transition-colors duration-300 hover:bg-[var(--primary)] hover:text-[var(--on-primary)]"
              >
                <LogOut size={14} strokeWidth={1.6} />
                {navbarContent.signOut}
              </button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
