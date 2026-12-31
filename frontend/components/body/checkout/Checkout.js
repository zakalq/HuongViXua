"use client";
import Link from "next/link";
import { useState } from "react";
import { useShop } from "../../shared/shop";
import { KEYS, read, write, useHydrated } from "../../shared/store";
import { Totals } from "../cart/CartView";
import Receipt from "./Receipt";
import { formatVnd } from "../../../lib/format";

const CITIES = ["Hà Nội", "TP. Hồ Chí Minh", "Đà Nẵng", "Hải Phòng", "Huế", "Cần Thơ", "Bắc Ninh", "Hải Dương", "Tỉnh thành khác"];
const PAYMENTS = [
  ["Thanh toán khi nhận hàng (COD)", "fa-money-bill-wave", "Kiểm tra nguyên vẹn hộp bánh trước khi thanh toán."],
  ["Chuyển khoản ngân hàng (VietQR)", "fa-qrcode", "MB Bank · STK: 8686 9868 1986 · Chủ TK: TIEM BANH HUONG VI XUA."],
  ["Ví điện tử MoMo / VNPay", "fa-wallet", "Nhanh chóng, xác nhận đơn tức thì."],
];
const field = "w-full mt-1.5 px-3.5 py-2.5 rounded-xl border border-crimson/20 bg-white text-sm font-normal focus:outline-none focus:border-crimson";
const card = "bg-cream-card border border-crimson/15 rounded-3xl p-6 shadow-sm";

function Field({ label, wide, ...props }) {
  return (
    <label className={`block text-xs font-semibold ${wide ? "sm:col-span-2" : ""}`}>{label}
      <input {...props} className={field} />
    </label>
  );
}

export default function Checkout() {
  const { cart, clearCart, toast } = useShop();
  const [payment, setPayment] = useState(PAYMENTS[0][0]);
  const [busy, setBusy] = useState(false);
  const [order, setOrder] = useState(null);

  async function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const phone = f.phone.trim();
    if (!/^[0-9\s+\-.]{9,15}$/.test(phone)) return toast("Số điện thoại chưa đúng định dạng (9–15 chữ số).", false);
    const payload = {
      customer: { name: f.name.trim(), phone, email: f.email.trim(), address: `${f.address.trim()}, ${f.city}`, note: f.note.trim() },
      payment_method: payment,
      voucher: cart.voucher?.code || null,
      lines: cart.items.map((it) => ({ product_id: it.product_id, variant: it.variant, quantity: it.quantity, box_type: it.box_type, box_style: it.box_style, glass_color: it.glass_color, include_tea: it.include_tea, cake_ids: it.cake_ids, card_message: it.card_message, card_sender: it.card_sender })),
    };
    setBusy(true);
    try {
      const res = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const body = await res.json().catch(() => ({}));
      // Server không nhận đơn thì giữ nguyên giỏ, không báo thành công giả.
      if (!res.ok || !body.order) throw new Error(body.error);
      write(KEYS.orders, [body.order, ...read(KEYS.orders, [])]);
      setOrder(body.order);
      clearCart();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setBusy(false);
      toast(err.message || "Không đặt được đơn, vui lòng thử lại.", false);
    }
  }

  if (!useHydrated()) return null;
  if (order) return <Receipt order={order} />;
  if (!cart.items.length) {
    return (
      <div className="bg-cream-card border border-crimson/15 rounded-3xl p-12 text-center max-w-lg mx-auto">
        <h3 className="font-serif text-3xl font-bold text-crimson mb-2">Giỏ hàng của bạn đang trống</h3>
        <p className="text-sm text-ink-muted mb-6">Vui lòng chọn bánh trước khi tiến hành thanh toán.</p>
        <Link href="/products" className="inline-flex px-6 py-3 rounded-full bg-crimson text-white text-sm font-semibold">Quay lại tiệm bánh</Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-7 space-y-6">
        <div className={card}>
          <h4 className="font-serif text-3xl font-bold text-crimson mb-5">1. Thông Tin Người Nhận</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Họ và tên *" type="text" name="name" placeholder="Nguyễn Văn An" required />
            <Field label="Số điện thoại *" type="tel" name="phone" placeholder="09xx xxx xxx" required />
            <Field label="Email (nhận hóa đơn)" type="email" name="email" placeholder="email@example.com" />
            <label className="block text-xs font-semibold">Tỉnh / Thành phố *
              <select name="city" className={field} required>
                <option value="">Chọn Tỉnh / Thành phố</option>
                {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <Field wide label="Địa chỉ chi tiết (Số nhà, đường, phường/xã) *" type="text" name="address" placeholder="Số 38 Hàng Điếu, Hoàn Kiếm..." required />
            <label className="block text-xs font-semibold sm:col-span-2">Ghi chú giao hàng
              <textarea name="note" rows={2} className={field} placeholder="Ví dụ: Giao trước 17h, gọi điện trước khi đến..." />
            </label>
          </div>
        </div>

        <div className={card}>
          <h4 className="font-serif text-3xl font-bold text-crimson mb-5">2. Phương Thức Thanh Toán</h4>
          <div className="space-y-3">
            {PAYMENTS.map(([value, icon, note]) => (
              <label key={value} className={`flex items-start gap-3 p-4 rounded-2xl border-2 cursor-pointer transition ${payment === value ? "border-crimson bg-crimson-soft" : "border-crimson/15 bg-white hover:border-crimson"}`}>
                <input type="radio" name="payment_method" className="mt-1 accent-crimson" checked={payment === value} onChange={() => setPayment(value)} />
                <div>
                  <div className="font-semibold text-sm"><i className={`fa-solid ${icon} text-crimson mr-2`} />{value}</div>
                  <div className="text-xs text-ink-muted">{note}</div>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className={`${card} lg:sticky lg:top-24`}>
          <h4 className="font-serif text-3xl font-bold text-crimson mb-4">Đơn Hàng Của Bạn</h4>
          <div className="space-y-3 max-h-72 overflow-y-auto pb-4 mb-4 border-b border-crimson/10">
            {cart.items.map((it) => (
              <div key={it.key} className="flex gap-3 items-start">
                <img src={it.image} alt={it.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                <div className="flex-1 text-xs">
                  <div className="font-semibold text-ink">{it.name}</div>
                  <div className="text-ink-muted line-clamp-2">{it.variant}</div>
                  <div className="flex justify-between mt-1"><span className="text-ink-muted">SL: {it.quantity}</span><span className="font-bold text-crimson">{formatVnd(it.price * it.quantity)}</span></div>
                </div>
              </div>
            ))}
          </div>
          <Totals cart={cart} />
          <div className="flex justify-between items-center my-4">
            <span className="font-bold text-base">Tổng cộng</span>
            <span className="text-2xl font-bold text-crimson">{formatVnd(cart.total)}</span>
          </div>
          <button type="submit" disabled={busy} className="w-full py-3.5 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white text-sm font-semibold hover:shadow-lg transition btn-shimmer mb-2 disabled:opacity-50">
            <i className="fa-solid fa-circle-check mr-2" />Xác nhận đặt bánh
          </button>
          <Link href="/cart" className="block text-center text-xs text-ink-muted hover:text-crimson">← Quay lại chỉnh sửa giỏ hàng</Link>
        </div>
      </div>
    </form>
  );
}
