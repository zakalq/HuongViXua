"use client";
import { useCallback, useEffect, useState } from "react";
import { useShop } from "../../shared/shop";
import { KEYS, read } from "../../shared/store";
import OrderCard from "./OrderCard";

const SAMPLE = "HVX-20260001";

export default function Tracking({ code = "" }) {
  const { data } = useShop();
  const [query, setQuery] = useState(code);
  const [result, setResult] = useState(null); // { q, orders }

  const search = useCallback(async (raw) => {
    const q = raw.trim();
    if (!q) return;
    const digits = q.replace(/\D+/g, "");
    const remote = await fetch("/api/track?code=" + encodeURIComponent(q)).then((r) => r.json()).then((d) => d.orders || []).catch(() => []);
    const local = read(KEYS.orders, data.defaultOrders).filter((o) =>
      (o.order_code || "").toLowerCase() === q.toLowerCase() || (digits.length >= 9 && (o.customer?.phone || "").replace(/\D+/g, "") === digits)
    );
    setResult({ q, orders: [...remote, ...local.filter((l) => !remote.some((r) => r.order_code === l.order_code))] });
  }, [data.defaultOrders]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- tra cứu mã có sẵn trên URL
    if (code) search(code);
  }, [code, search]);

  return (
    <>
      <div className="bg-cream-card border border-crimson/15 rounded-3xl p-6 sm:p-8 max-w-2xl mx-auto mb-10 shadow-sm">
        <form onSubmit={(e) => { e.preventDefault(); search(query); }}>
          <label htmlFor="trackingQuery" className="block text-sm font-semibold mb-2">Mã đơn hàng hoặc Số điện thoại đặt hàng</label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input type="text" id="trackingQuery" value={query} onChange={(e) => setQuery(e.target.value)} className="flex-1 px-4 py-3 rounded-xl border border-crimson/20 bg-white text-sm focus:outline-none focus:border-crimson" placeholder="Ví dụ: HVX-20260001 hoặc 0912345678" required />
            <button type="submit" className="px-6 py-3 rounded-xl bg-crimson text-white text-sm font-semibold hover:bg-crimson-dark transition"><i className="fa-solid fa-magnifying-glass mr-1.5" />Tra cứu</button>
          </div>
          <div className="text-xs text-ink-muted mt-2.5">
            Thử ngay với mã đơn mẫu: <button type="button" onClick={() => { setQuery(SAMPLE); search(SAMPLE); }} className="text-crimson font-semibold hover:underline">{SAMPLE}</button>
          </div>
        </form>
      </div>
      {result && !result.orders.length && (
        <div className="bg-cream-card border border-crimson/15 rounded-3xl p-12 text-center max-w-xl mx-auto">
          <i className="fa-solid fa-box-open text-5xl text-gold" />
          <h4 className="font-serif text-3xl font-bold text-crimson mt-4 mb-2">Không tìm thấy đơn hàng &quot;{result.q}&quot;</h4>
          <p className="text-sm text-ink-muted">Vui lòng kiểm tra lại mã đơn hoặc liên hệ hotline <strong>{data.site.phone}</strong>.</p>
        </div>
      )}
      <div className="space-y-6 max-w-4xl mx-auto">
        {result?.orders.map((o) => <OrderCard key={o.order_code} order={o} />)}
      </div>
    </>
  );
}
