"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { getSignInHref, setSignInReason } from "@/app/lib/auth";
import { authPageContent, type AuthMode } from "@/app/data/authData";
import { MIN_SECRET_LENGTH, useAuthForm } from "@/app/hooks/useAuthForm";
import { AuthField, SecretField } from "@/app/components/auth/AuthField";
import AuthFormOptions from "@/app/components/auth/AuthFormOptions";

const { fields: fieldCopy, submit: submitCopy } = authPageContent;

/**
 * The sign-in / sign-up form panel: heading, optional "why you're here"
 * notice, fields, error, submit and the link to the other mode. Form state
 * lives in `useAuthForm`.
 */
export default function AuthForm({ mode }: { mode: AuthMode }) {
  const { isSignUp, nextPath, notice, fields, error, isSubmitting, handleSubmit } =
    useAuthForm(mode);

  const otherMode: AuthMode = isSignUp ? "signin" : "signup";

  // Keep ?next= when switching modes so the visitor still returns there
  const switchHref =
    nextPath === "/"
      ? isSignUp
        ? "/sign-in"
        : "/sign-up"
      : getSignInHref(nextPath, otherMode);

  const submitLabel = isSubmitting
    ? isSignUp
      ? submitCopy.signupBusy
      : submitCopy.signinBusy
    : submitCopy[mode];

  return (
    <>
      {/* Form Heading */}
      <div className="mb-7 sm:mb-8">
        <h2
          className={`${cormorant.className} text-4xl font-medium leading-none sm:text-5xl lg:text-6xl`}
        >
          {authPageContent.heading[mode]}
        </h2>

        <p className="mt-4 text-sm leading-6 text-[var(--foreground)]/55">
          {authPageContent.description[mode]}
        </p>
      </div>

      {notice && (
        <p
          role="status"
          className="mb-5 rounded-xl border border-[var(--primary)]/20 bg-[var(--surface)] px-4 py-3 text-xs leading-5 text-[var(--foreground)]/75"
        >
          {notice}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
        {isSignUp && (
          <AuthField
            id="fullName"
            name="name"
            type="text"
            autoComplete="name"
            required
            label={fieldCopy.name.label}
            placeholder={fieldCopy.name.placeholder}
            value={fields.name}
            onValueChange={fields.setName}
          />
        )}

        <AuthField
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          label={fieldCopy.email.label}
          placeholder={fieldCopy.email.placeholder}
          value={fields.email}
          onValueChange={fields.setEmail}
        />

        <SecretField
          id="password"
          name="password"
          autoComplete={isSignUp ? "new-password" : "current-password"}
          required
          minLength={MIN_SECRET_LENGTH}
          {...fieldCopy.secret}
          value={fields.secret}
          onValueChange={fields.setSecret}
        />

        {isSignUp && (
          <SecretField
            id="confirmPassword"
            name="confirmPassword"
            autoComplete="new-password"
            required
            minLength={MIN_SECRET_LENGTH}
            {...fieldCopy.confirmSecret}
            value={fields.confirmSecret}
            onValueChange={fields.setConfirmSecret}
          />
        )}

        <AuthFormOptions
          isSignUp={isSignUp}
          acceptedTerms={fields.acceptedTerms}
          onAcceptedTermsChange={fields.setAcceptedTerms}
          rememberMe={fields.rememberMe}
          onRememberMeChange={fields.setRememberMe}
        />

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-2.5 text-xs text-red-600"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="group flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-[var(--primary)] text-sm font-semibold text-[var(--on-primary)] shadow-lg shadow-[var(--primary)]/15 transition duration-300 hover:-translate-y-0.5 hover:brightness-95 active:translate-y-0 disabled:cursor-wait disabled:opacity-70 sm:h-14"
        >
          {submitLabel}

          <ArrowUpRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </button>
      </form>

      <div className="mt-7 border-t border-[var(--border)] pt-5 text-center sm:mt-8 sm:pt-6">
        <p className="text-xs text-[var(--foreground)]/55">
          {authPageContent.switchPrompt[mode]}

          <Link
            href={switchHref}
            onClick={() => {
              // Carry the reason over so the other form repeats it
              if (notice) setSignInReason(notice);
            }}
            className="ml-1.5 font-semibold text-[var(--primary)] transition hover:underline"
          >
            {authPageContent.switchLink[mode]}
          </Link>
        </p>
      </div>
    </>
  );
}
