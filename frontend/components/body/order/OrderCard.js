import { formatVnd, formatDateTimeVi } from "../../../lib/format";
import { asset } from "../../../lib/asset";

const STEPS = [["fa-clipboard-check", "Đã tiếp nhận"], ["fa-fire-burner", "Bếp đang làm bánh"], ["fa-truck-fast", "Đang giao hàng"], ["fa-house-chimney-user", "Giao thành công"]];

export default function OrderCard({ order }) {
  const current = order.status_step || 1;
  return (
    <div className="bg-cream-card border border-crimson/15 rounded-3xl p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap justify-between items-center gap-3 pb-4 mb-6 border-b border-crimson/10">
        <div>
          <div className="text-xs text-ink-muted">Mã đơn hàng</div>
          <h3 className="font-serif text-3xl font-bold text-crimson">{order.order_code}</h3>
        </div>
        <div className="sm:text-right">
          <span className="inline-block px-4 py-1.5 rounded-full bg-crimson text-white text-xs font-semibold">{order.status}</span>
          <div className="text-xs text-ink-muted mt-1">Đặt lúc: {formatDateTimeVi(order.created_at)}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {STEPS.map(([icon, label], i) => (
          <div key={label} className="text-center">
            <div className={`w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center text-lg border-2 ${current > i ? "bg-gradient-to-br from-crimson to-crimson-dark text-white border-gold shadow-lg" : "bg-cream-soft text-ink-muted border-crimson/15"}`}><i className={`fa-solid ${icon}`} /></div>
            <div className={`text-xs font-semibold ${current > i ? "text-crimson" : "text-ink-muted"}`}>{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-2xl bg-cream-soft text-xs mb-6">
        <div><div className="text-ink-muted">Người nhận</div><div className="font-semibold mt-0.5">{order.customer.name}</div></div>
        <div><div className="text-ink-muted">Số điện thoại</div><div className="font-semibold mt-0.5">{order.customer.phone}</div></div>
        <div><div className="text-ink-muted">Thanh toán</div><div className="font-semibold mt-0.5">{order.payment_method}</div></div>
        <div className="md:col-span-3"><div className="text-ink-muted">Địa chỉ giao bánh</div><div className="font-semibold mt-0.5">{order.customer.address}</div></div>
      </div>

      <div className="space-y-3 text-xs">
        {order.items.map((it, i) => (
          <div key={i} className="flex justify-between items-center gap-3 py-2 border-b border-crimson/10">
            <div className="flex items-center gap-3">
              <img src={asset(it.image)} alt={it.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
              <div>
                <div className="font-semibold text-sm">{it.name} × {it.quantity}</div>
                <div className="text-ink-muted">{it.variant}</div>
              </div>
            </div>
            <div className="font-bold text-crimson whitespace-nowrap">{formatVnd(it.price * it.quantity)}</div>
          </div>
        ))}
        <div className="flex justify-between text-lg font-bold text-crimson pt-3"><span>Tổng giá trị đơn</span><span>{formatVnd(order.total)}</span></div>
      </div>
    </div>
  );
}
