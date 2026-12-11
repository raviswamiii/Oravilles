"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { useRouter } from "next/navigation";
import {
  getCurrentUser,
  getSafeNextPath,
  setAuthFlash,
  signIn,
  signUp,
  takeSignInReason,
} from "@/app/lib/auth";
import { authMessages, type AuthMode } from "@/app/data/authData";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MIN_SECRET_LENGTH = 8;

// ---------- Browser reads (server render always sees the defaults) ----------

const subscribeToHistory = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};

/** Page to return to after signing in (from ?next=), "/" by default. */
const readNextPath = () =>
  getSafeNextPath(new URLSearchParams(window.location.search).get("next"));
const getServerNextPath = () => "/";

const subscribeToNothing = () => () => {};
const getTrue = () => true;
const getFalse = () => false;

/**
 * State and submit logic for the sign-in / sign-up form: field values,
 * validation, the "why you're here" notice, and the redirect afterwards.
 * Visitors who are already signed in are sent straight to `nextPath`.
 */
export function useAuthForm(mode: AuthMode) {
  const isSignUp = mode === "signup";
  const router = useRouter();

  const nextPath = useSyncExternalStore(
    subscribeToHistory,
    readNextPath,
    getServerNextPath,
  );
  const isHydrated = useSyncExternalStore(subscribeToNothing, getTrue, getFalse);

  // The reason (e.g. "Please sign in to view your cart.") is single-use, so
  // it is taken once when the form mounts. It is only shown after
  // hydration so the prerendered HTML and the first client render match.
  const [storedNotice] = useState(() =>
    typeof window === "undefined" ? "" : (takeSignInReason() ?? ""),
  );
  const notice = isHydrated ? storedNotice : "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [secret, setSecret] = useState("");
  const [confirmSecret, setConfirmSecret] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Already signed in: nothing to do here. Reads the URL directly so the
  // redirect never uses the pre-hydration "/" default.
  useEffect(() => {
    if (getCurrentUser()) router.replace(readNextPath());
  }, [router]);

  // First failed rule wins, in the order the fields appear
  const validate = () => {
    if (isSignUp && name.trim().length < 2) return authMessages.nameTooShort;
    if (!EMAIL_PATTERN.test(email.trim())) return authMessages.invalidEmail;
    if (secret.length < MIN_SECRET_LENGTH) return authMessages.secretTooShort;
    if (isSignUp && secret !== confirmSecret) {
      return authMessages.secretMismatch;
    }
    if (isSignUp && !acceptedTerms) return authMessages.termsRequired;
    return "";
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationError = validate();
    setError(validationError);
    if (validationError) return;

    setIsSubmitting(true);

    try {
      const result = isSignUp
        ? await signUp(name, email, secret)
        : await signIn(email, secret, rememberMe);

      if (!result.ok) {
        setError(result.error);
        return;
      }

      const firstName = result.user.name.split(" ")[0];
      setAuthFlash(
        isSignUp
          ? authMessages.welcomeNew(firstName)
          : authMessages.welcomeBack(firstName),
      );

      router.push(nextPath);
    } catch {
      setError(authMessages.genericError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isSignUp,
    nextPath,
    notice,
    fields: {
      name,
      setName,
      email,
      setEmail,
      secret,
      setSecret,
      confirmSecret,
      setConfirmSecret,
      rememberMe,
      setRememberMe,
      acceptedTerms,
      setAcceptedTerms,
    },
    error,
    isSubmitting,
    handleSubmit,
  };
}
