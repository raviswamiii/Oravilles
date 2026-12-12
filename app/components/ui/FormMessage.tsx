import type { ReactNode } from "react";
import { CircleAlert, CircleCheck, Info } from "lucide-react";

type FormMessageProps = {
  children: ReactNode;
  /**
   * "error" (default), "success" or "info": all use the theme colour, only
   * the icon differs.
   */
  tone?: "error" | "success" | "info";
  /**
   * "box": a tinted card for a form-level message (e.g. "Incorrect email
   * or password."). "inline": a short line under a field.
   */
  variant?: "box" | "inline";
  /** Inline text size: "xs" (12px, default) or "2xs" (10px, for compact cards). */
  size?: "xs" | "2xs";
  id?: string;
  role?: "alert" | "status";
  /** Spacing around the message, e.g. "mt-3". */
  className?: string;
};

/**
 * Every error, success message and notice on the site, drawn in the
 * active theme's colours instead of alarm red or green, so it reads as
 * part of the design. Stateless.
 */
export default function FormMessage({
  children,
  tone = "error",
  variant = "inline",
  size = "xs",
  id,
  role = "alert",
  className = "",
}: FormMessageProps) {
  const Icon =
    tone === "success" ? CircleCheck : tone === "info" ? Info : CircleAlert;

  if (variant === "box") {
    return (
      <p
        id={id}
        role={role}
        aria-live={role === "status" ? "polite" : undefined}
        className={`flex items-start gap-2.5 rounded-xl border border-[var(--primary)]/30 bg-[var(--primary)]/[0.07] px-3.5 py-2.5 text-left text-xs leading-relaxed text-[var(--foreground)] ${className}`}
      >
        <Icon
          aria-hidden="true"
          size={15}
          className="mt-px shrink-0 text-[var(--primary)]"
        />
        <span>{children}</span>
      </p>
    );
  }

  return (
    <p
      id={id}
      role={role}
      className={`flex items-start gap-1.5 font-medium leading-snug text-[var(--primary)] ${
        size === "2xs" ? "text-[10px]" : "text-xs"
      } ${className}`}
    >
      <Icon
        aria-hidden="true"
        size={size === "2xs" ? 11 : 13}
        className="mt-px shrink-0"
      />
      <span>{children}</span>
    </p>
  );
}
