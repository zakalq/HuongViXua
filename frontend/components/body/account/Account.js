"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useShop } from "../../shared/shop";
import { formatVnd, formatDateTimeVi } from "../../../lib/format";

const input = "w-full px-4 py-2.5 rounded-xl border border-crimson/20 bg-white text-sm focus:outline-none focus:border-crimson";

async function api(path, body) {
  const res = await fetch(path, body === undefined ? {} : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Có lỗi xảy ra.");
  return data;
}

function AuthForm() {
  const { setUser } = useShop();
  const [reg, setReg] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const { user } = await api(reg ? "/api/register" : "/api/login", Object.fromEntries(new FormData(e.currentTarget)));
      setUser(user);
    } catch (ex) { setError(ex.message); }
  }

  return (
    <>
      <h1 className="font-serif text-3xl font-bold text-crimson mb-1">{reg ? "Tạo tài khoản" : "Đăng nhập"}</h1>
      <p className="text-xs text-ink-muted mb-6">{reg ? "Lưu lịch sử đơn hàng và đặt bánh nhanh hơn." : "Xem lại các đơn bánh bạn đã đặt."}</p>
      <form key={String(reg)} onSubmit={submit} className="space-y-4">
        {reg && <input name="name" required maxLength={100} placeholder="Họ và tên" autoComplete="name" className={input} />}
        {reg && <input name="phone" maxLength={30} placeholder="Số điện thoại (không bắt buộc)" autoComplete="tel" className={input} />}
        <input name="email" type="email" required placeholder="Email" autoComplete="email" className={input} />
        <input name="password" type="password" required minLength={reg ? 8 : 1} placeholder={reg ? "Mật khẩu (từ 8 ký tự)" : "Mật khẩu"} autoComplete={reg ? "new-password" : "current-password"} className={input} />
        {error && <p className="text-xs text-red-700" role="alert">{error}</p>}
        <button className="w-full py-3 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white text-sm font-semibold hover:shadow-lg transition">{reg ? "Đăng ký" : "Đăng nhập"}</button>
      </form>
      <button type="button" className="mt-5 text-xs text-crimson hover:underline" onClick={() => { setReg(!reg); setError(""); }}>{reg ? "Đã có tài khoản? Đăng nhập" : "Chưa có tài khoản? Đăng ký"}</button>
    </>
  );
}

function Profile({ user }) {
  const { setUser } = useShop();
  const [orders, setOrders] = useState([]);
  useEffect(() => { api("/api/my-orders").then((d) => setOrders(d.orders)).catch(() => {}); }, []);

  async function logout() {
    await api("/api/logout", {}).catch(() => {});
    setUser(null);
  }

  return (
    <>
      <h1 className="font-serif text-3xl font-bold text-crimson">Xin chào, {user.name}</h1>
      <p className="text-xs text-ink-muted mb-6">{user.email}</p>
      <h2 className="text-sm font-bold uppercase tracking-widest text-crimson mb-3">Đơn hàng của bạn</h2>
      <div className="space-y-2 mb-6">
        {!orders.length && <p className="text-xs text-ink-muted">Bạn chưa có đơn hàng nào.</p>}
        {orders.map((o) => (
          <Link key={o.order_code} href={`/order-tracking?code=${encodeURIComponent(o.order_code)}`} className="flex justify-between items-center gap-3 p-3 rounded-xl bg-cream-soft text-xs hover:bg-crimson-soft transition">
            <span><strong className="text-crimson">{o.order_code}</strong><br />{o.status} · {formatDateTimeVi(o.created_at)}</span>
            <strong>{formatVnd(o.total)}</strong>
          </Link>
        ))}
      </div>
      <button type="button" onClick={logout} className="w-full py-2.5 rounded-full border border-crimson text-crimson text-sm font-semibold hover:bg-crimson-soft transition">Đăng xuất</button>
    </>
  );
}

export default function Account() {
  const { user } = useShop();
  return user ? <Profile user={user} /> : <AuthForm />;
}
