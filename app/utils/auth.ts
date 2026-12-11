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

const startSession = (user: CurrentUser, remember: boolean) => {
  // "Remember me" keeps the session after the browser closes;
  // otherwise it lasts only for this browser tab session.
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  (remember ? localStorage : sessionStorage).setItem(
    SESSION_KEY,
    JSON.stringify(user),
  );
  window.dispatchEvent(new Event(AUTH_UPDATED_EVENT));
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
  window.dispatchEvent(new Event(AUTH_UPDATED_EVENT));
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

// Current signed-in user; null on the server and until the browser loads
export const useCurrentUser = () => {
  const [user, setUser] = useState<CurrentUser | null>(null);

  useEffect(() => {
    const refresh = () => setUser(getCurrentUser());

    refresh();
    window.addEventListener(AUTH_UPDATED_EVENT, refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener(AUTH_UPDATED_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  return user;
};
