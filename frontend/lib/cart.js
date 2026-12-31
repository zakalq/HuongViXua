// Tính toán giỏ hàng (hàm thuần, không đụng trình duyệt). Server vẫn tính lại tiền khi đặt đơn.
import { formatVnd } from "./format.js";
import { DEFAULT_GLASS_COLOR, giftBoxImage } from "./giftBox.js";

export const BOX_FEE = { 4: 85000, 6: 110000 };
export const TEA_FEE = 95000;

export function summarize(items, code, data) {
  let subtotal = 0, count = 0;
  for (const item of items) {
    const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
    subtotal += (parseInt(item.price, 10) || 0) * qty;
    count += qty;
  }
  const threshold = data.site.freeShippingThreshold;
  const shipping = subtotal === 0 || subtotal >= threshold ? 0 : data.site.defaultShippingFee;
  let discount = 0, voucher = null;
  const v = code && data.vouchers[code];
  if (v && subtotal >= v.min_order) {
    voucher = v;
    if (v.type === "percent") discount = Math.min(Math.round((subtotal * v.value) / 100), v.max_discount);
    else if (v.type === "fixed") discount = Math.min(v.value, subtotal);
    else if (v.type === "shipping") discount = shipping;
  }
  return { items, count, subtotal, shipping, discount, voucher, total: Math.max(0, subtotal + shipping - discount), freeShipLeft: Math.max(0, threshold - subtotal) };
}

export function addItem(items, product, variantIndex = 0, quantity = 1) {
  const variant = product.variants?.[variantIndex] || product.variants?.[0] || { label: product.weight, price: product.price };
  const key = `${product.id}_${variant.label}`;
  const qty = Math.max(1, Math.min(99, parseInt(quantity, 10) || 1));
  if (items.some((i) => i.key === key))
    return items.map((i) => (i.key === key ? { ...i, quantity: Math.min(99, i.quantity + qty) } : i));
  return [...items, {
    key, product_id: product.id, slug: product.slug, name: product.name, variant: variant.label,
    price: parseInt(variant.price, 10), quantity: qty, image: product.image, is_custom: false,
  }];
}

export function setQty(items, key, qty) {
  const n = parseInt(qty, 10) || 0;
  return n <= 0 ? items.filter((i) => i.key !== key) : items.map((i) => (i.key === key ? { ...i, quantity: Math.min(99, n) } : i));
}

export function giftBoxItem({ size, style, glassColor, glassColorName, includeTea, message, sender, cakes }) {
  const counts = {};
  for (const c of cakes) counts[c.name] = (counts[c.name] || 0) + 1;
  let details = `Vỏ hộp: ${style} · Kính: ${glassColorName || glassColor || "Trong suốt"} · Bánh: ${Object.entries(counts).map(([name, qty]) => `${qty}× ${name}`).join(", ")}`;
  if (includeTea) details += " · Kèm 50g Trà Sen Tây Hồ";
  if (message.trim()) {
    details += ` · Thiệp: "${message.trim().slice(0, 120)}"`;
    if (sender.trim()) details += ` (${sender.trim().slice(0, 40)})`;
  }
  return {
    key: "GIFT_" + Date.now(), product_id: "CUSTOM-GIFT", slug: "gift-box",
    name: `Hộp Quà Tự Chọn ${size} Bánh (${style} · Kính ${glassColorName || "Trong suốt"})`, variant: details,
    price: cakes.reduce((s, c) => s + c.price, 0) + BOX_FEE[size] + (includeTea ? TEA_FEE : 0),
    quantity: 1, image: giftBoxImage(style, glassColor), is_custom: true,
    box_type: String(size), box_style: style, glass_color: glassColor || DEFAULT_GLASS_COLOR, include_tea: includeTea, cake_ids: cakes.map((c) => c.id),
    card_message: message.trim().slice(0, 120), card_sender: sender.trim().slice(0, 40),
  };
}

export function voucherResult(rawCode, subtotal, data) {
  const code = (rawCode || "").trim().toUpperCase();
  if (!code) return { ok: true, code: null, message: "Đã gỡ mã ưu đãi." };
  const v = data.vouchers[code];
  if (!v) return { ok: false, message: `Mã ưu đãi "${code}" không tồn tại hoặc đã hết hạn.` };
  if (subtotal < v.min_order) return { ok: false, message: `Mã ${code} áp dụng cho đơn tối thiểu ${formatVnd(v.min_order)}.` };
  return { ok: true, code, message: `Áp dụng thành công mã ${code}: ${v.label}` };
}
