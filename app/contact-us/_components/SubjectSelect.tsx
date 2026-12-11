"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { contactFormContent, subjectOptions } from "@/app/data/contactUsData";
import { useEscapeKey } from "@/app/hooks/useEscapeKey";
import { fieldLabelClass } from "@/app/contact-us/_components/FormField";

type SubjectSelectProps = {
  value: string;
  onChange: (subject: string) => void;
  /** Called when the list is toggled, e.g. to clear a stale status message. */
  onToggle?: () => void;
};

/**
 * Custom dropdown for the enquiry subject. Owns only whether the list is
 * open; closes on Esc, on choosing an option, or when focus leaves it.
 * A hidden input keeps the value in the form's FormData.
 */
export default function SubjectSelect({
  value,
  onChange,
  onToggle,
}: SubjectSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const copy = contactFormContent.fields.subject;

  useEscapeKey(isOpen, () => setIsOpen(false));

  return (
    <div className="sm:col-span-2">
      <label htmlFor="subject" className={fieldLabelClass}>
        {copy.label}
      </label>

      <div className="relative">
        {/* Dropdown Trigger */}
        <button
          type="button"
          onClick={() => {
            setIsOpen((open) => !open);
            onToggle?.();
          }}
          onBlur={(event) => {
            // Stay open while focus moves onto one of the options
            if (!event.currentTarget.parentElement?.contains(event.relatedTarget)) {
              setIsOpen(false);
            }
          }}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          className={`flex h-14 w-full items-center justify-between rounded-xl border bg-[var(--background)]/50 px-4 text-left text-sm outline-none transition-all duration-300 ${
            isOpen
              ? "border-[var(--primary)] bg-[var(--surface)]"
              : "border-[var(--border)] hover:border-[var(--foreground)]/25"
          }`}
        >
          <span className="text-[var(--foreground)]">
            {value || copy.placeholder}
          </span>

          <span
            className={`flex h-8 w-8 items-center justify-center text-[var(--foreground)]/55 transition-all duration-300 ${
              isOpen ? "rotate-180 border-[var(--primary)] text-[var(--primary)]" : ""
            }`}
          >
            <ChevronDown size={15} strokeWidth={1.5} />
          </span>
        </button>

        {/* Dropdown Menu */}
        <div
          className={`absolute left-0 right-0 top-[calc(100%+10px)] z-30 origin-top rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-[0_18px_45px_rgba(0,0,0,0.12)] transition-all duration-200 ${
            isOpen
              ? "visible translate-y-0 scale-100 opacity-100"
              : "invisible -translate-y-2 scale-[0.98] opacity-0"
          }`}
          role="listbox"
          aria-label={copy.listLabel}
        >
          {subjectOptions.map((option, index) => {
            const isSelected = value === option;

            return (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className={`group flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left transition-all duration-200 ${
                  isSelected
                    ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                    : "text-[var(--foreground)] hover:bg-[var(--background)]"
                }`}
              >
                <span className="flex items-center gap-4">
                  <span
                    className={`text-[9px] font-medium tabular-nums ${
                      isSelected
                        ? "text-[var(--primary)]"
                        : "text-[var(--foreground)]/35"
                    }`}
                  >
                    0{index + 1}
                  </span>

                  <span className="text-xs font-medium">{option}</span>
                </span>

                {isSelected && (
                  <Check
                    size={15}
                    strokeWidth={1.8}
                    className="text-[var(--primary)]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hidden field so the selected subject is included in FormData */}
      <input type="hidden" name="subject" value={value} />
    </div>
  );
}
