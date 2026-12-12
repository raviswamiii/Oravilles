import {
  getCurrentUser,
  getUserStorageKey,
  GUEST_CART_KEY,
} from "@/app/lib/auth";

export const CART_UPDATED_EVENT = "cartUpdated";

/** One stay in the cart, as the room page saves it. Dates are "YYYY-MM-DD". */
export type CartItem = {
  id: string;
  roomId: number | string;
  roomName: string;
  image: string;
  location: string;
  pricePerNight: number;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  guests: number;
  rooms: number;
  nights: number;
  totalPrice: number;
};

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

// ---------- external store (for useSyncExternalStore) ----------

/**
 * Re-runs `onChange` whenever the cart may have changed: `saveCart()` in
 * this tab, or any storage write in another tab (another tab's cart edit,
 * sign-in or sign-out).
 */
export const subscribeToCart = (onChange: () => void) => {
  window.addEventListener(CART_UPDATED_EVENT, onChange);
  window.addEventListener("storage", onChange);

  return () => {
    window.removeEventListener(CART_UPDATED_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

/**
 * The stored cart as its raw JSON string ("[]" when signed out). A string
 * compares equal by value, so useSyncExternalStore only re-renders when the
 * cart really changed; parse it with `readCart()`-style care in a useMemo.
 */
export const readCartSnapshot = (): string => {
  const key = getCartKey();
  return (key && localStorage.getItem(key)) || "[]";
};

/** "1 room", "2 nights": `unit` is the [singular, plural] pair. */
export const plural = (count: number, unit: readonly [string, string]) =>
  `${count} ${count === 1 ? unit[0] : unit[1]}`;
