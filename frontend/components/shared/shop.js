"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { KEYS, read, write, useStored } from "./store";
import { summarize, addItem, setQty, voucherResult } from "../../lib/cart";
import { asset } from "../../lib/asset";

const Ctx = createContext(null);
export const useShop = () => useContext(Ctx);
const EMPTY = [];

// Dữ liệu + giỏ hàng + yêu thích + thông báo + lớp phủ, dùng chung cho mọi component.
export default function ShopProvider({ data, children }) {
  const items = useStored(KEYS.cart, EMPTY);
  const code = useStored(KEYS.voucher, null);
  const wishlist = useStored(KEYS.wishlist, EMPTY);
  const [toasts, setToasts] = useState(EMPTY);
  const [overlay, setOverlay] = useState(null); // "search" | "wishlist" | "cart" | { quickView: id }
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("/api/me").then((r) => r.json()).then((d) => setUser(d.user || null)).catch(() => {});
  }, []);

  const cart = useMemo(() => summarize(items.map((i) => ({ ...i, image: asset(i.image) })), code, data), [items, code, data]);

  function toast(message, ok = true) {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, ok }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }
  const closeToast = (id) => setToasts((t) => t.filter((x) => x.id !== id));
  const saveItems = (next) => write(KEYS.cart, next);
  const findProduct = (id) => data.products.find((p) => p.id === id);

  function addToCart(id, variantIndex = 0, quantity = 1, openCart = false) {
    const product = findProduct(id);
    if (!product) return;
    saveItems(addItem(read(KEYS.cart, []), product, variantIndex, quantity));
    toast(`Đã thêm "${product.name}" vào giỏ bánh!`);
    if (openCart) setOverlay("cart");
  }
  const pushItem = (item) => saveItems([...read(KEYS.cart, []), item]);
  const updateQty = (key, qty) => saveItems(setQty(read(KEYS.cart, []), key, qty));
  function removeItem(key) {
    saveItems(read(KEYS.cart, []).filter((i) => i.key !== key));
    toast("Đã xóa sản phẩm khỏi giỏ hàng.");
  }
  function clearCart() {
    saveItems([]);
    write(KEYS.voucher, null);
  }
  function applyVoucher(raw) {
    const r = voucherResult(raw, cart.subtotal, data);
    if (r.ok) write(KEYS.voucher, r.code);
    toast(r.message, r.ok);
  }
  function toggleWishlist(id) {
    const list = read(KEYS.wishlist, []);
    const added = !list.includes(id);
    write(KEYS.wishlist, added ? [id, ...list] : list.filter((x) => x !== id));
    const name = findProduct(id)?.name;
    if (name) toast(added ? `Đã lưu "${name}" vào danh sách yêu thích ♥` : `Đã bỏ "${name}" khỏi yêu thích.`, added);
  }

  const value = {
    data, cart, wishlist, toasts, toast, closeToast, overlay, setOverlay, user, setUser,
    findProduct, addToCart, pushItem, updateQty, removeItem, clearCart, applyVoucher, toggleWishlist,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
