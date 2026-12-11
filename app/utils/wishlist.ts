import {
  getCurrentUser,
  getUserStorageKey,
  GUEST_WISHLIST_KEY,
} from "@/app/utils/auth";

// Each account has its own wishlist; signed out there is none
const getWishlistKey = () => {
  const user = getCurrentUser();
  return user ? getUserStorageKey(GUEST_WISHLIST_KEY, user.email) : null;
};

export const getWishlist = (): number[] => {
  if (typeof window === "undefined") return [];

  const key = getWishlistKey();
  if (!key) return [];

  try {
    const saved = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export const saveWishlist = (ids: number[]) => {
  const key = getWishlistKey();
  if (!key) return;

  localStorage.setItem(key, JSON.stringify(ids));

  window.dispatchEvent(new Event("wishlistUpdated"));
};
