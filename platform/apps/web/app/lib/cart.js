const CART_KEY = "gue-smart-farming-cart";

export function getSavedCart() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCart(items) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("gue-cart-updated"));
}

export function clearSavedCart() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(CART_KEY);
  window.dispatchEvent(new Event("gue-cart-updated"));
}