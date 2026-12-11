import { cartPageContent, type GuestFieldKey } from "@/app/data/cartData";

/** Contact details the hotel needs to reply to a booking request. */
export type GuestDetails = Record<GuestFieldKey, string>;

export type GuestDetailErrors = Partial<Record<GuestFieldKey, string>>;

const { errors } = cartPageContent.form;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Digits with optional +, spaces, dashes, dots or brackets
const PHONE_PATTERN = /^\+?[\d\s\-().]+$/;

/** Field id used by the label, the error message and focus-on-error. */
export const getGuestInputId = (field: GuestFieldKey) => `guest-${field}`;

export const trimGuestDetails = (details: GuestDetails): GuestDetails => ({
  name: details.name.trim(),
  email: details.email.trim(),
  phone: details.phone.trim(),
});

/** One message per invalid field; an empty object means the form is valid. */
export const validateGuestDetails = (
  details: GuestDetails,
): GuestDetailErrors => {
  const { name, email, phone } = trimGuestDetails(details);
  const phoneDigits = phone.replace(/\D/g, "");
  const result: GuestDetailErrors = {};

  if (name.length < 2) result.name = errors.nameRequired;

  if (!email) result.email = errors.emailRequired;
  else if (!EMAIL_PATTERN.test(email)) result.email = errors.emailInvalid;

  if (!phone) {
    result.phone = errors.phoneRequired;
  } else if (
    !PHONE_PATTERN.test(phone) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15
  ) {
    result.phone = errors.phoneInvalid;
  }

  return result;
};
