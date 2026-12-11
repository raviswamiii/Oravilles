"use client";

import React from "react";
import { UserRound } from "lucide-react";
import { useAuthState } from "@/app/lib/auth";
import { SignInLinks } from "@/app/components/SignInPrompt";
import { signInPromptContent } from "@/app/data/authData";

type RequireSignInProps = {
  // Why an account is needed, e.g. "Please sign in to view your cart."
  message: string;
  children: React.ReactNode;
};

/**
 * Gate for account pages (cart, wishlist, bookings): renders children for
 * a signed-in user; anyone else sees a short note with sign-in links and
 * stays on the page. Nobody is redirected. Stateless (reads auth state).
 */
const RequireSignIn = ({ message, children }: RequireSignInProps) => {
  const { user, ready } = useAuthState();

  if (!ready) {
    return (
      <main className="flex min-h-[70svh] items-center justify-center">
        <p className="text-xs text-[var(--muted)]">{signInPromptContent.loading}</p>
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
            {signInPromptContent.title}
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
