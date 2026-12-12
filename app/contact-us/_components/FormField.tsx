import FormMessage from "@/app/components/ui/FormMessage";
import type { ReactNode } from "react";

export const inputBaseClass =
  "w-full rounded-xl border bg-[var(--background)]/50 px-4 text-sm text-[var(--foreground)] outline-none transition-all placeholder:text-[var(--foreground)]/35 focus:bg-[var(--surface)]";

export const getInputStateClass = (hasError: boolean) =>
  hasError
    ? "border-[var(--primary)] focus:border-[var(--primary)]"
    : "border-[var(--border)] hover:border-[var(--foreground)]/25 focus:border-[var(--primary)]";

export const fieldLabelClass =
  "mb-3 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--foreground)]/60";

type FormFieldProps = {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  /** The input/textarea; wire `aria-describedby` to `${id}-error`. */
  children: ReactNode;
};

/**
 * Label + control + inline error for the contact form. Stateless; the
 * required star and error text come from props.
 */
export default function FormField({
  id,
  label,
  required = false,
  error,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className={fieldLabelClass}>
        {label}
        {required && (
          <>
            {" "}
            <span className="text-[var(--primary)]">*</span>
          </>
        )}
      </label>

      {children}

      {error && (
        <FormMessage id={`${id}-error`} className="mt-2">
          {error}
        </FormMessage>
      )}
    </div>
  );
}
