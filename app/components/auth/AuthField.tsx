"use client";

import { useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";

export const authInputClass =
  "h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-sm outline-none transition placeholder:text-[var(--foreground)]/35 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10 sm:h-[52px]";

const labelClass = "mb-2 block text-xs font-semibold tracking-wide";

type AuthFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange"
> & {
  id: string;
  label: string;
  value: string;
  onValueChange: (value: string) => void;
};

/** A labelled text input for the auth form. Stateless. */
export function AuthField({
  id,
  label,
  value,
  onValueChange,
  ...inputProps
}: AuthFieldProps) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>

      <input
        id={id}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        className={authInputClass}
        {...inputProps}
      />
    </div>
  );
}

type SecretFieldProps = AuthFieldProps & {
  showLabel: string;
  hideLabel: string;
};

/**
 * A labelled password input with a show/hide toggle. Owns only whether
 * the characters are visible.
 */
export function SecretField({
  id,
  label,
  value,
  onValueChange,
  showLabel,
  hideLabel,
  ...inputProps
}: SecretFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type={isVisible ? "text" : "password"}
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          className={`${authInputClass} pr-12`}
          {...inputProps}
        />

        <button
          type="button"
          onClick={() => setIsVisible((visible) => !visible)}
          aria-label={isVisible ? hideLabel : showLabel}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--foreground)]/45 transition hover:text-[var(--primary)]"
        >
          {isVisible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}
