"use client";

import FormMessage from "@/app/components/ui/FormMessage";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { cartPageContent, type GuestFieldKey } from "@/app/data/cartData";
import type { CartItem } from "@/app/lib/cart";
import { useCurrentUser } from "@/app/lib/auth";
import { toISODate } from "@/app/lib/stayDates";
import { getStayIssue, saveBookingRequest } from "@/app/cart/_lib/cartStays";
import {
  getGuestInputId,
  trimGuestDetails,
  validateGuestDetails,
  type GuestDetailErrors,
  type GuestDetails,
} from "@/app/cart/_lib/guestDetails";
import type { BookedSummary } from "@/app/cart/_components/BookingSuccess";

type BookingDetailsFormProps = {
  items: CartItem[];
  /** Some stay is unavailable or in the past (shown under the button). */
  hasStayIssues: boolean;
  onBooked: (summary: BookedSummary) => void;
};

const { form: text } = cartPageContent;

/**
 * Guest contact form + "Book rooms". On submit it re-checks every stay,
 * validates the details, then saves the booking request.
 *
 * State: the field values (prefilled with the account's name and email),
 * per-field errors and the form-level error.
 */
export default function BookingDetailsForm({
  items,
  hasStayIssues,
  onBooked,
}: BookingDetailsFormProps) {
  const user = useCurrentUser();

  const [details, setDetails] = useState<GuestDetails>(() => ({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: "",
  }));
  const [fieldErrors, setFieldErrors] = useState<GuestDetailErrors>({});
  const [formError, setFormError] = useState("");

  const handleChange = (field: GuestFieldKey, value: string) => {
    setDetails((current) => ({ ...current, [field]: value }));

    // Clear the field's error as soon as the guest edits it
    if (fieldErrors[field]) {
      setFieldErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (items.length === 0) return;

    // Check availability again right before booking
    const today = toISODate(new Date());
    if (items.some((item) => getStayIssue(item, items, today))) {
      setFormError(text.errors.staysNeedAttention);
      return;
    }

    // The hotel needs a way to reply, so contact details are required
    const errors = validateGuestDetails(details);
    const firstInvalid = text.fields.find((field) => errors[field.key]);

    if (firstInvalid) {
      setFieldErrors(errors);
      setFormError("");
      document.getElementById(getGuestInputId(firstInvalid.key))?.focus();
      return;
    }

    const guest = trimGuestDetails(details);

    try {
      saveBookingRequest(items, guest);
      setFormError("");
      onBooked({ stayCount: items.length, email: guest.email });
    } catch {
      setFormError(text.errors.submitFailed);
    }
  };

  const visibleError =
    formError || (hasStayIssues ? text.errors.staysNeedAttention : "");

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-7">
      <fieldset className="border-t border-[var(--border)] pt-6">
        <legend className="sr-only">{text.legend}</legend>

        <p className="mb-1 text-[9px] uppercase tracking-[0.2em] text-[var(--primary)]">
          {text.eyebrow}
        </p>
        <p className="mb-5 text-[10px] leading-[1.8] text-[var(--muted)]">
          {text.description}
        </p>

        <div className="space-y-4">
          {text.fields.map((field) => {
            const error = fieldErrors[field.key];
            const inputId = getGuestInputId(field.key);

            return (
              <div key={field.key}>
                <label
                  htmlFor={inputId}
                  className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--foreground)]/60"
                >
                  {field.label} <span className="text-[var(--primary)]">*</span>
                </label>

                <input
                  id={inputId}
                  name={field.key}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  required
                  value={details[field.key]}
                  onChange={(event) =>
                    handleChange(field.key, event.target.value)
                  }
                  placeholder={field.placeholder}
                  aria-invalid={!!error}
                  aria-describedby={error ? `${inputId}-error` : undefined}
                  className={`h-12 w-full rounded-xl border bg-[var(--background)]/60 px-4 text-xs text-[var(--foreground)] outline-none transition-all placeholder:text-[var(--foreground)]/35 focus:border-[var(--primary)] ${
                    error
                      ? "border-[var(--primary)]"
                      : "border-[var(--border)] hover:border-[var(--foreground)]/25"
                  }`}
                />

                {error && (
                  <FormMessage
                    id={`${inputId}-error`}
                    size="2xs"
                    className="mt-1.5"
                  >
                    {error}
                  </FormMessage>
                )}
              </div>
            );
          })}
        </div>
      </fieldset>

      <button
        type="submit"
        className="group mt-7 flex w-full items-center justify-between rounded-full bg-[var(--foreground)] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--background)] transition-opacity hover:opacity-85"
      >
        <span>{text.submit}</span>

        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
          <ArrowUpRight size={16} />
        </span>
      </button>

      {visibleError && (
        <FormMessage variant="box" className="mt-3">
          {visibleError}
        </FormMessage>
      )}
    </form>
  );
}
