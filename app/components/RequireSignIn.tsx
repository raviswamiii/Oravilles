"use client";

import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  getSignInHref,
  setSignInReason,
  useAuthState,
} from "@/app/utils/auth";

type RequireSignInProps = {
  // Shown on the sign-in page, e.g. "Please sign in to view your cart."
  message: string;
  children: React.ReactNode;
};

// Account pages (cart, wishlist, bookings) only render for a signed-in
// user. Anyone else is sent to sign in and brought back here afterwards.
const RequireSignIn = ({ message, children }: RequireSignInProps) => {
  const { user, ready } = useAuthState();
  const router = useRouter();
  const wasSignedIn = useRef(false);

  useEffect(() => {
    if (!ready) return;

    if (user) {
      wasSignedIn.current = true;
      return;
    }

    // Signed out from this page: go home rather than back to the sign-in form
    if (wasSignedIn.current) {
      router.replace("/");
      return;
    }

    setSignInReason(message);
    router.replace(
      getSignInHref(`${window.location.pathname}${window.location.search}`),
    );
  }, [ready, user, message, router]);

  if (!ready || !user) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center">
        <p className="text-xs text-[var(--muted)]">
          {ready ? "Taking you to sign in…" : "Loading…"}
        </p>
      </main>
    );
  }

  return <>{children}</>;
};

export default RequireSignIn;
