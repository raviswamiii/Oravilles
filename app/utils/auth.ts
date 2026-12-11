"use client";

import { useEffect, useState } from "react";

// ------------------------------------------------------------
// Browser-only accounts.
// The site has no backend yet, so accounts live in this browser's
// localStorage. Passwords are never stored as plain text: each one is
// saved as a salted SHA-256 hash. This keeps the demo honest, but it is
// NOT a replacement for real server-side authentication.
// ------------------------------------------------------------

const ACCOUNTS_KEY = "hotel-accounts";
const SESSION_KEY = "hotel-session";
const FLASH_KEY = "hotel-auth-flash";
export const AUTH_UPDATED_EVENT = "authUpdated";
export const AUTH_FLASH_EVENT = "authFlash";

type StoredAccount = {
  name: string;
  email: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
};

export type CurrentUser = {
  name: string;
  email: string;
};

export type AuthResult =
  | { ok: true; user: CurrentUser }
  | { ok: false; error: string };

const normalizeEmail = (email: string) => email.trim().toLowerCase();

const toHex = (buffer: ArrayBuffer) =>
  Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

const createSalt = () => {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return toHex(bytes.buffer);
};

const hashPassword = async (password: string, salt: string) => {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  return toHex(await crypto.subtle.digest("SHA-256", data));
};

const readAccounts = (): StoredAccount[] => {
  try {
    const parsed = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

// Cart and wishlist are kept per account under "<key>:<email>"
export const GUEST_CART_KEY = "hotelCart";
export const GUEST_WISHLIST_KEY = "hotel-wishlist";

export const getUserStorageKey = (baseKey: string, email: string) =>
  `${baseKey}:${email}`;

const readList = (key: string): unknown[] => {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

// A cart or wishlist saved before sign-in was required moves into the
// account that signs in first, instead of being lost
const claimGuestData = (email: string) => {
  const guestWishlist = readList(GUEST_WISHLIST_KEY);
  if (guestWishlist.length > 0) {
    const key = getUserStorageKey(GUEST_WISHLIST_KEY, email);
    localStorage.setItem(
      key,
      JSON.stringify([...new Set([...readList(key), ...guestWishlist])]),
    );
  }

  const guestCart = readList(GUEST_CART_KEY);
  if (guestCart.length > 0) {
    const key = getUserStorageKey(GUEST_CART_KEY, email);
    localStorage.setItem(key, JSON.stringify([...readList(key), ...guestCart]));
  }

  localStorage.removeItem(GUEST_WISHLIST_KEY);
  localStorage.removeItem(GUEST_CART_KEY);
};

// Everything that shows a cart or wishlist reloads when the account changes
const announceAccountChange = () => {
  window.dispatchEvent(new Event(AUTH_UPDATED_EVENT));
  window.dispatchEvent(new Event("cartUpdated"));
  window.dispatchEvent(new Event("wishlistUpdated"));
};

const startSession = (user: CurrentUser, remember: boolean) => {
  // "Remember me" keeps the session after the browser closes;
  // otherwise it lasts only for this browser tab session.
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  (remember ? localStorage : sessionStorage).setItem(
    SESSION_KEY,
    JSON.stringify(user),
  );
  claimGuestData(user.email);
  announceAccountChange();
};

export const getCurrentUser = (): CurrentUser | null => {
  if (typeof window === "undefined") return null;

  try {
    const saved =
      sessionStorage.getItem(SESSION_KEY) ?? localStorage.getItem(SESSION_KEY);
    const parsed = saved ? JSON.parse(saved) : null;

    return parsed && typeof parsed.email === "string" ? parsed : null;
  } catch {
    return null;
  }
};

export const signUp = async (
  name: string,
  email: string,
  password: string,
): Promise<AuthResult> => {
  const cleanName = name.trim();
  const cleanEmail = normalizeEmail(email);
  const accounts = readAccounts();

  if (accounts.some((account) => account.email === cleanEmail)) {
    return {
      ok: false,
      error: "An account with this email already exists. Please sign in.",
    };
  }

  const salt = createSalt();
  const passwordHash = await hashPassword(password, salt);

  localStorage.setItem(
    ACCOUNTS_KEY,
    JSON.stringify([
      ...accounts,
      {
        name: cleanName,
        email: cleanEmail,
        salt,
        passwordHash,
        createdAt: new Date().toISOString(),
      },
    ]),
  );

  const user = { name: cleanName, email: cleanEmail };
  startSession(user, true);

  return { ok: true, user };
};

export const signIn = async (
  email: string,
  password: string,
  remember: boolean,
): Promise<AuthResult> => {
  const cleanEmail = normalizeEmail(email);
  const account = readAccounts().find((item) => item.email === cleanEmail);

  // Same message for unknown email and wrong password, so the form
  // does not reveal which emails have accounts.
  const invalid: AuthResult = {
    ok: false,
    error: "Incorrect email or password.",
  };

  if (!account) return invalid;

  const passwordHash = await hashPassword(password, account.salt);
  if (passwordHash !== account.passwordHash) return invalid;

  const user = { name: account.name, email: account.email };
  startSession(user, remember);

  return { ok: true, user };
};

export const signOut = () => {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  announceAccountChange();
};

// Where to go after signing in. Only paths on this site are allowed, so a
// crafted ?next= link can't send someone to another website.
export const getSafeNextPath = (value: string | null | undefined) =>
  value &&
  value.startsWith("/") &&
  !value.startsWith("//") &&
  !value.startsWith("/\\")
    ? value
    : "/";

export const getSignInHref = (next: string, mode: "signin" | "signup" = "signin") =>
  `/${mode === "signin" ? "sign-in" : "sign-up"}?next=${encodeURIComponent(next)}`;

const getCurrentPath = () =>
  `${window.location.pathname}${window.location.search}`;

// Asks the site-wide SignInPrompt popup to open
export const SIGN_IN_PROMPT_EVENT = "signInPrompt";

export type SignInPromptDetail = {
  message: string;
  // Page to come back to after signing in
  returnTo: string;
};

// Returns a check for actions that need an account (cart, wishlist, reviews).
// Signed out, it shows a small popup explaining why, with links to sign in
// or create an account (then back to `returnTo`, default: this page).
// The visitor stays where they are unless they choose a link.
export const useSignInGate = () => {
  return (message: string, returnTo?: string) => {
    if (getCurrentUser()) return true;

    window.dispatchEvent(
      new CustomEvent<SignInPromptDetail>(SIGN_IN_PROMPT_EVENT, {
        detail: { message, returnTo: returnTo ?? getCurrentPath() },
      }),
    );
    return false;
  };
};

// Why the visitor was sent to sign in. Kept apart from the flash so the
// banner on the page being left does not pick it up; the sign-in page shows it.
const SIGN_IN_REASON_KEY = "hotel-sign-in-reason";

export const setSignInReason = (message: string) => {
  sessionStorage.setItem(SIGN_IN_REASON_KEY, message);
};

export const takeSignInReason = () => {
  const message = sessionStorage.getItem(SIGN_IN_REASON_KEY);
  if (message) sessionStorage.removeItem(SIGN_IN_REASON_KEY);
  return message;
};

// One-time message shown on the next page (e.g. "Welcome back")
export const setAuthFlash = (message: string) => {
  sessionStorage.setItem(FLASH_KEY, message);
  window.dispatchEvent(new Event(AUTH_FLASH_EVENT));
};

export const takeAuthFlash = () => {
  const message = sessionStorage.getItem(FLASH_KEY);
  if (message) sessionStorage.removeItem(FLASH_KEY);
  return message;
};

// Signed-in user plus whether the browser has been checked yet
// (`ready` is false on the server and during the first render)
export const useAuthState = () => {
  const [state, setState] = useState<{
    user: CurrentUser | null;
    ready: boolean;
  }>({ user: null, ready: false });

  useEffect(() => {
    const refresh = () => setState({ user: getCurrentUser(), ready: true });

    refresh();
    window.addEventListener(AUTH_UPDATED_EVENT, refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener(AUTH_UPDATED_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  return state;
};

// Current signed-in user; null on the server and until the browser loads
export const useCurrentUser = () => useAuthState().user;
