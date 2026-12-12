"use client";

import FormMessage from "@/app/components/ui/FormMessage";
import { ArrowUpRight } from "lucide-react";
import { contactFormContent } from "@/app/data/contactUsData";
import { useContactForm } from "@/app/hooks/useContactForm";
import FormField, {
  getInputStateClass,
  inputBaseClass,
} from "@/app/contact-us/_components/FormField";
import SubjectSelect from "@/app/contact-us/_components/SubjectSelect";

const { fields } = contactFormContent;

/**
 * The enquiry form: name, email, subject dropdown, message, privacy note,
 * submit button and the status line. Form state lives in `useContactForm`.
 */
export default function ContactForm() {
  const {
    formData,
    formErrors,
    isSubmitting,
    status,
    clearStatus,
    handleChange,
    selectSubject,
    handleSubmit,
  } = useContactForm();

  // aria wiring shared by every validated control
  const errorProps = (field: keyof typeof formErrors) => ({
    "aria-invalid": Boolean(formErrors[field]),
    "aria-describedby": formErrors[field] ? `${field}-error` : undefined,
  });

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="flex flex-1 flex-col">
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
          <FormField id="name" label={fields.name.label} required error={formErrors.name}>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={fields.name.placeholder}
              {...errorProps("name")}
              className={`h-14 ${inputBaseClass} ${getInputStateClass(Boolean(formErrors.name))}`}
            />
          </FormField>

          <FormField id="email" label={fields.email.label} required error={formErrors.email}>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={fields.email.placeholder}
              {...errorProps("email")}
              className={`h-14 ${inputBaseClass} ${getInputStateClass(Boolean(formErrors.email))}`}
            />
          </FormField>

          <SubjectSelect
            value={formData.subject}
            onChange={selectSubject}
            onToggle={clearStatus}
          />

          <FormField
            id="message"
            label={fields.message.label}
            required
            error={formErrors.message}
            className="sm:col-span-2"
          >
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder={fields.message.placeholder}
              {...errorProps("message")}
              className={`resize-none py-4 leading-7 ${inputBaseClass} ${getInputStateClass(Boolean(formErrors.message))}`}
            />
          </FormField>
        </div>

        {/* Footer */}
        <div className="mt-10 flex flex-col gap-6 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[250px] text-[10px] leading-5 text-[var(--foreground)]/45">
            {contactFormContent.privacyNote}
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="group inline-flex h-13 shrink-0 items-center justify-center gap-5 rounded-full bg-[var(--primary)] px-8 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--on-primary)] transition-all duration-300 hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? contactFormContent.submitting : contactFormContent.submit}

            {!isSubmitting && (
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            )}
          </button>
        </div>
      </form>

      {status && (
        <FormMessage
          variant="box"
          role="status"
          tone={status.type === "success" ? "success" : "error"}
          className="mt-4"
        >
          {status.message}
        </FormMessage>
      )}
    </>
  );
}
