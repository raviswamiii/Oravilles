"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AuthBanner from "./AuthBanner";
import SignInPrompt from "./SignInPrompt";
import { useSmoothScroll } from "@/app/utils/useSmoothScroll";

// Next.js scrolls the new page's first element into view, which leaves the
// sticky navbar's height (and any top margin) still scrolled. Go fully to the
// top on every page change. Back/forward keeps the browser's restored
// position, and links to an #anchor keep their target.
const useScrollToTopOnNavigate = (pathname: string) => {
  const historyNavAt = useRef(0);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const markHistoryNav = () => {
      historyNavAt.current = Date.now();
    };

    window.addEventListener("popstate", markHistoryNav);
    return () => window.removeEventListener("popstate", markHistoryNav);
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (Date.now() - historyNavAt.current < 1000) return;
    if (window.location.hash) return;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
};

export default function LayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  useScrollToTopOnNavigate(pathname);
  useSmoothScroll();

  const isAuthPage = pathname === "/sign-in" || pathname === "/sign-up";

  if (isAuthPage) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <AuthBanner />
      <SignInPrompt />
      <div className="px-[3vw] sm:px-[4vw] md:px-[6vw] lg:px-[8vw] xl:px-[10vw]">
        {children}
        <Footer />
      </div>
    </>
  );
}
