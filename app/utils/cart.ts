import {
  getCurrentUser,
  getUserStorageKey,
  GUEST_CART_KEY,
} from "@/app/utils/auth";

export const CART_UPDATED_EVENT = "cartUpdated";

// Each account has its own cart; signed out there is none
const getCartKey = () => {
  const user = getCurrentUser();
  return user ? getUserStorageKey(GUEST_CART_KEY, user.email) : null;
};

// Returns the signed-in user's cart items, or [] when signed out or unreadable
export const readCart = <T = Record<string, unknown>>(): T[] => {
  if (typeof window === "undefined") return [];

  const key = getCartKey();
  if (!key) return [];

  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export const saveCart = (items: unknown[]) => {
  const key = getCartKey();
  if (!key) return false;

  localStorage.setItem(key, JSON.stringify(items));
  window.dispatchEvent(new Event(CART_UPDATED_EVENT));
  return true;
};
