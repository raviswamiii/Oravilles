"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserRound, X } from "lucide-react";
import {
  SIGN_IN_PROMPT_EVENT,
  type SignInPromptDetail,
  getSignInHref,
  setSignInReason,
} from "@/app/lib/auth";
import { useEscapeKey } from "@/app/hooks/useEscapeKey";
import { signInPromptContent } from "@/app/data/authData";

type SignInLinksProps = {
  message: string;
  returnTo: string;
  onChoose?: () => void;
};

/** "Sign in" / "Create account" buttons that bring the visitor back afterwards. */
export const SignInLinks = ({
  message,
  returnTo,
  onChoose,
}: SignInLinksProps) => {
  const handleChoose = () => {
    // The sign-in page repeats why the account is needed
    setSignInReason(message);
    onChoose?.();
  };

  return (
    <div className="flex flex-col gap-2.5 sm:flex-row">
      <Link
        href={getSignInHref(returnTo)}
        onClick={handleChoose}
        className="flex h-11 w-full items-center justify-center whitespace-nowrap rounded-full bg-[var(--primary)] px-4 text-[10px] font-semibold uppercase tracking-[0.14em] sm:flex-1 text-[var(--on-primary)] transition hover:brightness-95"
      >
        {signInPromptContent.signIn}
      </Link>
      <Link
        href={getSignInHref(returnTo, "signup")}
        onClick={handleChoose}
        className="flex h-11 w-full items-center justify-center whitespace-nowrap rounded-full border border-[var(--border)] px-4 text-[10px] font-semibold uppercase tracking-[0.14em] sm:flex-1 text-[var(--foreground)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
      >
        {signInPromptContent.createAccount}
      </Link>
    </div>
  );
};

/**
 * Small popup shown when a signed-out visitor tries something that needs
 * an account (wishlist, add to cart, reviews). Owns the open prompt; it
 * closes on Esc, the backdrop, a link choice or leaving the page.
 */
const SignInPrompt = () => {
  const pathname = usePathname();
  const [prompt, setPrompt] = useState<SignInPromptDetail | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const close = () => {
    setPrompt(null);
    returnFocusRef.current?.focus();
  };

  useEffect(() => {
    const open = (event: Event) => {
      const detail = (event as CustomEvent<SignInPromptDetail>).detail;
      if (!detail) return;

      returnFocusRef.current = document.activeElement as HTMLElement | null;
      setPrompt(detail);
    };

    window.addEventListener(SIGN_IN_PROMPT_EVENT, open);
    return () => window.removeEventListener(SIGN_IN_PROMPT_EVENT, open);
  }, []);

  // Leaving the page closes it. Adjusting state during render (not in an
  // effect) means the old prompt never paints on the new page.
  const [promptPathname, setPromptPathname] = useState(pathname);
  if (promptPathname !== pathname) {
    setPromptPathname(pathname);
    setPrompt(null);
  }

  useEscapeKey(prompt !== null, close);

  // Move keyboard focus to "Sign in" when the popup opens
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prompt) dialogRef.current?.querySelector<HTMLElement>("a")?.focus();
  }, [prompt]);

  if (!prompt) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/40 p-4 sm:items-center"
      onClick={close}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sign-in-prompt-title"
        aria-describedby="sign-in-prompt-message"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          // Keep Tab inside the popup
          if (event.key !== "Tab") return;
          const items = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>("a, button"),
          );
          const first = items[0];
          const last = items[items.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }}
        className="relative w-full max-w-sm rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--foreground)] shadow-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={close}
          aria-label={signInPromptContent.closeLabel}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-[var(--foreground)]/50 transition hover:bg-[var(--background)] hover:text-[var(--primary)]"
        >
          <X size={16} />
        </button>

        <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
          <UserRound size={18} strokeWidth={1.6} />
        </span>

        <h2 id="sign-in-prompt-title" className="mb-1.5 text-lg font-medium">
          {signInPromptContent.title}
        </h2>
        <p
          id="sign-in-prompt-message"
          className="mb-6 text-sm leading-6 text-[var(--foreground)]/65"
        >
          {prompt.message}
        </p>

        <SignInLinks
          message={prompt.message}
          returnTo={prompt.returnTo}
          onChoose={() => setPrompt(null)}
        />
      </div>
    </div>
  );
};

export default SignInPrompt;
