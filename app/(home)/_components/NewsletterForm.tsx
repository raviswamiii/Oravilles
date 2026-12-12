"use client";

import FormMessage from "@/app/components/ui/FormMessage";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { cormorant } from "@/app/lib/fonts";
import { homeNewsletterData as text } from "@/app/data/homePageData";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ERROR_ID = "newsletter-error";

/**
 * Newsletter sign-up: email field + Subscribe, then a thank-you message.
 * Owns the email, the validation error and the subscribed flag. The
 * privacy note under the form is hidden once subscribed, so it lives here.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError(text.errors.empty);
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError(text.errors.invalid);
      return;
    }

    // Connect the newsletter API here before confirming the subscription
    setError("");
    setIsSubscribed(true);
    setEmail("");
  };

  return (
    <>
      <div className="mt-8 sm:mt-16">
        {isSubscribed ? (
          <div
            role="status"
            aria-live="polite"
            className="flex max-w-[650px] items-center gap-4 border border-[var(--primary)]/25 bg-[var(--surface)] px-6 py-5 animate-in fade-in duration-500"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10">
              <Check size={21} className="text-[var(--primary)]" />
            </div>

            <div>
              <h3 className={`${cormorant.className} text-2xl font-medium`}>
                {text.success.title}
              </h3>
              <p className="mt-1 text-xs leading-5 text-[var(--foreground)]/55">
                {text.success.description}
              </p>
            </div>
          </div>
        ) : (
          <>
            <form
              noValidate
              onSubmit={handleSubmit}
              className="flex w-full max-w-[650px] flex-col gap-3 sm:flex-row sm:gap-0"
            >
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                aria-label={text.inputLabel}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? ERROR_ID : undefined}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                }}
                placeholder={text.placeholder}
                className={`h-12 w-full min-w-0 border bg-[var(--surface)] px-4 text-sm text-[var(--foreground)] outline-none transition-all duration-300 placeholder:text-[var(--foreground)]/40 sm:h-[58px] sm:w-auto sm:flex-1 ${
                  error
                    ? "border-[var(--primary)] focus:border-[var(--primary)]"
                    : "border-[var(--border)] focus:border-[var(--primary)]"
                }`}
              />

              <button
                type="submit"
                className="group flex h-12 shrink-0 items-center justify-center gap-3 border border-[var(--primary)] bg-[var(--primary)] px-6 text-sm font-medium text-[var(--on-primary)] transition-all duration-300 hover:brightness-110 sm:h-[58px]"
              >
                {text.submitLabel}
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </form>

            {error && (
              <FormMessage id={ERROR_ID} className="mt-2">
                {error}
              </FormMessage>
            )}
          </>
        )}
      </div>

      {!isSubscribed && (
        <p className="mt-3 text-xs leading-5 tracking-wide text-[var(--foreground)]/45 sm:mt-1">
          {text.description}
        </p>
      )}
    </>
  );
}
