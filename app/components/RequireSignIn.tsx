"use client";

import React from "react";
import { UserRound } from "lucide-react";
import { useAuthState } from "@/app/utils/auth";
import { SignInLinks } from "./SignInPrompt";

type RequireSignInProps = {
  // Why an account is needed, e.g. "Please sign in to view your cart."
  message: string;
  children: React.ReactNode;
};

// Account pages (cart, wishlist, bookings) only show their content to a
// signed-in user. Anyone else sees a short note with sign-in links and
// stays on the page; nobody is redirected.
const RequireSignIn = ({ message, children }: RequireSignInProps) => {
  const { user, ready } = useAuthState();

  if (!ready) {
    return (
      <main className="flex min-h-[70svh] items-center justify-center">
        <p className="text-xs text-[var(--muted)]">Loading…</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-[70svh] items-center justify-center py-16">
        <section className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 text-center sm:p-9">
          <span className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
            <UserRound size={20} strokeWidth={1.6} />
          </span>
          <h1 className="mb-2 text-xl font-medium text-[var(--foreground)]">
            Sign in required
          </h1>
          <p className="mb-7 text-sm leading-6 text-[var(--foreground)]/65">
            {message}
          </p>
          <SignInLinks
            message={message}
            returnTo={`${window.location.pathname}${window.location.search}`}
          />
        </section>
      </main>
    );
  }

  return <>{children}</>;
};

export default RequireSignIn;
