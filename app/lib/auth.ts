"use client";

import { useMemo, useSyncExternalStore } from "react";

// ------------------------------------------------------------
// Browser-only accounts.
// The site has no backend yet, so accounts live in this browser's
// localStorage. Passwords are never stored as plain text: each one is
// stretched with PBKDF2-SHA-256 (600,000 iterations, random 16-byte salt),
// the current OWASP recommendation. This keeps the demo honest, but it is
// NOT a replacement for real server-side authentication: anything kept in
// the browser can be read or edited by whoever uses that browser.
// ------------------------------------------------------------

const ACCOUNTS_KEY = "hotel-accounts";
const SESSION_KEY = "hotel-session";
const FLASH_KEY = "hotel-auth-flash";
const ATTEMPTS_KEY = "hotel-auth-attempts";
export const AUTH_UPDATED_EVENT = "authUpdated";
export const AUTH_FLASH_EVENT = "authFlash";

const PBKDF2_ITERATIONS = 600_000;

// "Remember me" sessions last 30 days; tab-only sessions one day
const REMEMBERED_SESSION_MS = 30 * 24 * 60 * 60 * 1000;
const TAB_SESSION_MS = 24 * 60 * 60 * 1000;

// After this many wrong passwords in a row, sign-in pauses briefly
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 30 * 1000;

type StoredAccount = {
  name: string;
  email: string;
  salt: string;
  passwordHash: string;
  // Missing on accounts created before PBKDF2 (plain salted SHA-256);
  // those are upgraded the next time the owner signs in.
  algorithm?: "pbkdf2-sha256";
  iterations?: number;
  createdAt: string;
};

export type CurrentUser = {
  name: string;
  email: string;
};

type StoredSession = CurrentUser & { expiresAt?: number };

export type AuthResult =
  | { ok: true; user: CurrentUser }
  | { ok: false; error: string };

const normalizeEmail = (email: string) => email.trim().toLowerCase();

// ---------- hashing ----------

const toHex = (buffer: ArrayBuffer) =>
  Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

const createSalt = () => {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return toHex(bytes.buffer);
};

const pbkdf2Hash = async (
  password: string,
  salt: string,
  iterations: number,
) => {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: new TextEncoder().encode(salt),
      iterations,
    },
    key,
    256,
  );
  return toHex(bits);
};

// The original scheme, kept only to verify and upgrade older accounts
const legacySha256Hash = async (password: string, salt: string) => {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  return toHex(await crypto.subtle.digest("SHA-256", data));
};

// Compares every character so the time taken doesn't hint at how much matched
const constantTimeEqual = (a: string, b: string) => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
};

const verifyPassword = async (password: string, account: StoredAccount) => {
  const hash =
    account.algorithm === "pbkdf2-sha256"
      ? await pbkdf2Hash(
          password,
          account.salt,
          account.iterations ?? PBKDF2_ITERATIONS,
        )
      : await legacySha256Hash(password, account.salt);
  return constantTimeEqual(hash, account.passwordHash);
};

const createPasswordRecord = async (password: string) => {
  const salt = createSalt();
  return {
    salt,
    passwordHash: await pbkdf2Hash(password, salt, PBKDF2_ITERATIONS),
    algorithm: "pbkdf2-sha256" as const,
    iterations: PBKDF2_ITERATIONS,
  };
};

// ---------- storage ----------

const readAccounts = (): StoredAccount[] => {
  try {
    const parsed = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeAccounts = (accounts: StoredAccount[]) =>
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));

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

// ---------- failed-attempt throttle ----------

type AttemptLog = Record<string, { count: number; lockedUntil?: number }>;

const readAttempts = (): AttemptLog => {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(ATTEMPTS_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
};

const writeAttempts = (log: AttemptLog) =>
  sessionStorage.setItem(ATTEMPTS_KEY, JSON.stringify(log));

const recordFailedAttempt = (email: string) => {
  const log = readAttempts();
  const count = (log[email]?.count ?? 0) + 1;
  log[email] =
    count >= MAX_FAILED_ATTEMPTS
      ? { count: 0, lockedUntil: Date.now() + LOCKOUT_MS }
      : { count };
  writeAttempts(log);
};

const clearFailedAttempts = (email: string) => {
  const log = readAttempts();
  delete log[email];
  writeAttempts(log);
};

const getLockoutSeconds = (email: string) => {
  const lockedUntil = readAttempts()[email]?.lockedUntil ?? 0;
  return Math.max(0, Math.ceil((lockedUntil - Date.now()) / 1000));
};

// ---------- session ----------

// Everything that shows a cart or wishlist reloads when the account changes
const announceAccountChange = () => {
  window.dispatchEvent(new Event(AUTH_UPDATED_EVENT));
  window.dispatchEvent(new Event("cartUpdated"));
  window.dispatchEvent(new Event("wishlistUpdated"));
};

const startSession = (user: CurrentUser, remember: boolean) => {
  // "Remember me" keeps the session after the browser closes;
  // otherwise it lasts only for this browser tab session.
  const session: StoredSession = {
    ...user,
    expiresAt: Date.now() + (remember ? REMEMBERED_SESSION_MS : TAB_SESSION_MS),
  };
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  (remember ? localStorage : sessionStorage).setItem(
    SESSION_KEY,
    JSON.stringify(session),
  );
  claimGuestData(user.email);
  announceAccountChange();
};

// Raw session JSON, or null when signed out or expired. Returning the
// string (not a parsed object) gives React a stable snapshot to compare.
const readSessionRaw = (): string | null => {
  try {
    const raw =
      sessionStorage.getItem(SESSION_KEY) ?? localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const { expiresAt } = JSON.parse(raw) as StoredSession;
    return typeof expiresAt === "number" && expiresAt < Date.now() ? null : raw;
  } catch {
    return null;
  }
};

const parseSession = (raw: string | null): CurrentUser | null => {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as StoredSession;
    return typeof parsed.email === "string" && typeof parsed.name === "string"
      ? { name: parsed.name, email: parsed.email }
      : null;
  } catch {
    return null;
  }
};

export const getCurrentUser = (): CurrentUser | null => {
  if (typeof window === "undefined") return null;
  return parseSession(readSessionRaw());
};

// ---------- public actions ----------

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

  writeAccounts([
    ...accounts,
    {
      name: cleanName,
      email: cleanEmail,
      ...(await createPasswordRecord(password)),
      createdAt: new Date().toISOString(),
    },
  ]);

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

  const waitSeconds = getLockoutSeconds(cleanEmail);
  if (waitSeconds > 0) {
    return {
      ok: false,
      error: `Too many attempts. Please try again in ${waitSeconds} seconds.`,
    };
  }

  const accounts = readAccounts();
  const account = accounts.find((item) => item.email === cleanEmail);

  // Same message for unknown email and wrong password, so the form
  // does not reveal which emails have accounts.
  const invalid: AuthResult = {
    ok: false,
    error: "Incorrect email or password.",
  };

  if (!account || !(await verifyPassword(password, account))) {
    recordFailedAttempt(cleanEmail);
    return invalid;
  }

  clearFailedAttempts(cleanEmail);

  // Older accounts still use the fast SHA-256 hash: re-hash with PBKDF2
  // now that we have the correct password in hand
  if (account.algorithm !== "pbkdf2-sha256") {
    const upgraded = { ...account, ...(await createPasswordRecord(password)) };
    writeAccounts(
      accounts.map((item) => (item.email === cleanEmail ? upgraded : item)),
    );
  }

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

// ---------- React hooks ----------

const subscribeToAuth = (onChange: () => void) => {
  window.addEventListener(AUTH_UPDATED_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(AUTH_UPDATED_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

const subscribeToNothing = () => () => {};

// Signed-in user plus whether the browser has been checked yet
// (`ready` is false on the server and during hydration, so server and
// first client render always match)
export const useAuthState = () => {
  const raw = useSyncExternalStore(subscribeToAuth, readSessionRaw, () => null);
  const ready = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
  const user = useMemo(() => parseSession(raw), [raw]);

  return useMemo(() => ({ user, ready }), [user, ready]);
};

// Current signed-in user; null on the server and until the browser loads
export const useCurrentUser = () => useAuthState().user;
