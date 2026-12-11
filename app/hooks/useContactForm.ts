"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { contactFormContent, subjectOptions } from "@/app/data/contactUsData";

export type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactFormErrors = Partial<
  Record<"name" | "email" | "message", string>
>;

type SubmitStatus = { type: "success" | "error"; message: string } | null;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_MESSAGE_LENGTH = 10;
const STORAGE_KEY = "hotelEnquiries";
// Fields in on-screen order, so focus goes to the first problem
const VALIDATED_FIELDS = ["name", "email", "message"] as const;

const EMPTY_FORM: ContactFormData = {
  name: "",
  email: "",
  subject: subjectOptions[0],
  message: "",
};

const validateContactForm = (data: ContactFormData): ContactFormErrors => {
  const { validation } = contactFormContent;
  const errors: ContactFormErrors = {};
  const name = data.name.trim();
  const email = data.email.trim();
  const message = data.message.trim();

  if (!name) errors.name = validation.nameRequired;
  else if (name.length < 2) errors.name = validation.nameTooShort;

  if (!email) errors.email = validation.emailRequired;
  else if (!EMAIL_PATTERN.test(email)) errors.email = validation.emailInvalid;

  if (!message) errors.message = validation.messageRequired;
  else if (message.length < MIN_MESSAGE_LENGTH) {
    errors.message = validation.messageTooShort(MIN_MESSAGE_LENGTH);
  }

  return errors;
};

/** There is no backend yet, so enquiries are kept in this browser. */
const saveEnquiry = (data: ContactFormData) => {
  const stored = localStorage.getItem(STORAGE_KEY);
  const existing: unknown = stored ? JSON.parse(stored) : [];

  if (!Array.isArray(existing)) {
    throw new Error("Invalid enquiry storage");
  }

  const enquiry = {
    name: data.name.trim(),
    email: data.email.trim(),
    subject: data.subject,
    message: data.message.trim(),
    submittedAt: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, enquiry]));
};

/**
 * State for the contact enquiry form: field values, per-field errors, the
 * submitting flag and the success/error message shown after sending.
 */
export function useContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>(null);

  const clearStatus = () => setStatus(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    clearStatus();
    // Editing a field clears its error straight away
    setFormErrors((prev) =>
      name in prev ? { ...prev, [name]: undefined } : prev,
    );
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const selectSubject = (subject: string) => {
    setFormData((prev) => ({ ...prev, subject }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    clearStatus();

    const errors = validateContactForm(formData);
    setFormErrors(errors);

    const firstInvalidField = VALIDATED_FIELDS.find((field) => errors[field]);
    if (firstInvalidField) {
      document.getElementById(firstInvalidField)?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate a short submission process
      await new Promise((resolve) => setTimeout(resolve, 800));

      saveEnquiry(formData);

      setStatus({ type: "success", message: contactFormContent.successMessage });
      setFormData(EMPTY_FORM);
    } catch {
      setStatus({ type: "error", message: contactFormContent.errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    formErrors,
    isSubmitting,
    status,
    clearStatus,
    handleChange,
    selectSubject,
    handleSubmit,
  };
}
