"use client";

import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import Logo from "@/app/components/Logo";
import ChangeTheme from "@/app/components/ChangeTheme";
import DesktopNav from "@/app/components/navbar/DesktopNav";
import NavDrawer from "@/app/components/navbar/NavDrawer";
import type { DrawerLink } from "@/app/components/navbar/navLinkState";
import { setAuthFlash, signOut, useCurrentUser } from "@/app/lib/auth";
import { useEscapeKey } from "@/app/hooks/useEscapeKey";
import {
  accountNavLinks,
  homeNavLink,
  navbarContent,
  primaryNavLinks,
  signedInNavLink,
  signedOutNavLink,
} from "@/app/data/navigationData";

/**
 * Sticky site header: logo, desktop links, greeting, theme switcher and
 * the menu button. Owns the drawer's open state, closes it on navigation,
 * Esc or sign-out, and locks page scroll while it is open.
 */
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const currentUser = useCurrentUser();
  const firstName = currentUser?.name.split(" ")[0];

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close the drawer whenever the route changes. Adjusting state during
  // render (instead of in an effect) avoids an extra paint with it open.
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setIsMenuOpen(false);
  }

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

  // Prevent background scrolling while the drawer is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Signing out always lands on the home page, so the next person to sign
  // in starts fresh instead of being sent back to the page (and its
  // sign-in link) the last user left. The banner lives in the layout, so
  // the "signed out" message still shows there.
  const handleSignOut = () => {
    signOut();
    setAuthFlash(navbarContent.signedOutMessage);
    closeMenu();
    router.replace("/");
  };

  const drawerLinks: DrawerLink[] = [
    homeNavLink,
    ...primaryNavLinks.map((link) => ({ ...link, mainPage: true })),
    ...accountNavLinks,
    // Signed-in users see their bookings and get an account block with
    // Sign out instead of Login
    currentUser ? signedInNavLink : signedOutNavLink,
  ];

  return (
    <div data-site-header className="sticky top-0 z-40">
      {/* Main Navbar */}
      <div className="w-full border-b-[0.5px] border-[var(--primary)]/20 bg-[var(--background)]/85 text-sm backdrop-blur-xl">
        <div className="flex items-center justify-between px-[3vw] py-3 sm:px-[4vw] md:px-[6vw] lg:px-[8vw] xl:px-[10vw]">
          <Logo />

          <DesktopNav pathname={pathname} />

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {firstName && (
              <span className="hidden max-w-[140px] truncate text-xs text-[var(--foreground)]/70 md:inline">
                {navbarContent.greeting} {firstName}
              </span>
            )}

            <ChangeTheme />

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--foreground)] transition-all duration-300 hover:bg-[var(--primary)]/10 hover:text-[var(--primary)]"
              aria-label={navbarContent.openMenuLabel}
              aria-expanded={isMenuOpen}
            >
              <Menu size={21} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      <NavDrawer
        isOpen={isMenuOpen}
        pathname={pathname}
        links={drawerLinks}
        currentUser={currentUser}
        closeButtonRef={closeButtonRef}
        onClose={closeMenu}
        onNavigate={() => setIsMenuOpen(false)}
        onSignOut={handleSignOut}
      />
    </div>
  );
};

export default Navbar;
