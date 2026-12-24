"use client";
import { useMemo, useSyncExternalStore } from "react";

export const KEYS = {
  cart: "hvx_cart_v1", voucher: "hvx_voucher_v1", wishlist: "hvx_wishlist_v1",
  reviews: "hvx_reviews_v1", orders: "hvx_orders_v1", contacts: "hvx_contacts_v1",
};

const listeners = new Set();
const subscribe = (fn) => {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => { listeners.delete(fn); window.removeEventListener("storage", fn); };
};

export function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}

export function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  listeners.forEach((fn) => fn());
}

// Server không có localStorage nên lần render đầu luôn là fallback, sau đó React đọc lại ở trình duyệt.
export function useStored(key, fallback) {
  const raw = useSyncExternalStore(subscribe, () => localStorage.getItem(key), () => null);
  return useMemo(() => {
    try { return JSON.parse(raw) ?? fallback; } catch { return fallback; }
  }, [raw, fallback]);
}

export const useHydrated = () => useSyncExternalStore(subscribe, () => true, () => false);
