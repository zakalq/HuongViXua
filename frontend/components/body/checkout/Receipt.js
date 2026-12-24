import Link from "next/link";
import { formatVnd } from "../../../lib/format";

export default function Receipt({ order }) {
  return (
    <div className="bg-cream-card border border-crimson/15 rounded-3xl p-6 sm:p-10 max-w-3xl mx-auto shadow-heritage">
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 text-3xl flex items-center justify-center mx-auto mb-4"><i className="fa-solid fa-check" /></div>
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson">Đặt Hàng Thành Công</span>
        <h2 className="font-serif text-4xl font-bold text-crimson mt-1 mb-2">Cảm Ơn Bạn Đã Chọn Hương Vị Xưa!</h2>
        <p className="text-sm text-ink-muted mb-4">Đơn hàng đã được chuyển tới bếp bánh. Chúng tôi sẽ gọi xác nhận trong vòng 15 phút.</p>
        <div className="inline-block px-5 py-2 rounded-full bg-cream-soft border border-gold font-bold text-crimson text-lg">Mã đơn hàng: {order.order_code}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-2xl bg-cream-soft text-xs mb-6">
        <div><div className="text-ink-muted">Người nhận</div><div className="font-semibold mt-0.5">{order.customer.name} · {order.customer.phone}</div></div>
        <div><div className="text-ink-muted">Phương thức thanh toán</div><div className="font-semibold mt-0.5">{order.payment_method}</div></div>
        <div className="md:col-span-2"><div className="text-ink-muted">Địa chỉ giao hàng</div><div className="font-semibold mt-0.5">{order.customer.address}</div></div>
      </div>

      <h6 className="font-bold text-sm mb-3">Chi tiết món bánh</h6>
      <div className="space-y-2.5 text-xs mb-8">
        {order.items.map((it, i) => (
          <div key={i} className="flex justify-between gap-4 py-2 border-b border-crimson/10">
            <div><div className="font-semibold">{it.name} × {it.quantity}</div><div className="text-ink-muted">{it.variant}</div></div>
            <div className="font-bold text-crimson whitespace-nowrap">{formatVnd(it.price * it.quantity)}</div>
          </div>
        ))}
        <div className="flex justify-between pt-2"><span className="text-ink-muted">Phí vận chuyển</span><span>{order.shipping === 0 ? "Miễn phí" : formatVnd(order.shipping)}</span></div>
        {order.discount > 0 && <div className="flex justify-between text-emerald-700"><span>Giảm giá ({order.voucher})</span><span>-{formatVnd(order.discount)}</span></div>}
        <div className="flex justify-between text-lg font-bold text-crimson pt-3 border-t border-crimson/15"><span>Tổng thanh toán</span><span>{formatVnd(order.total)}</span></div>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <Link href={`/order-tracking?code=${encodeURIComponent(order.order_code)}`} className="px-6 py-3 rounded-full bg-crimson text-white text-sm font-semibold hover:bg-crimson-dark transition"><i className="fa-solid fa-truck-fast mr-2" />Theo dõi đơn</Link>
        <button type="button" onClick={() => window.print()} className="px-6 py-3 rounded-full border border-ink/25 text-ink text-sm font-semibold hover:border-crimson hover:text-crimson transition"><i className="fa-solid fa-print mr-1.5" />In phiếu đặt</button>
        <Link href="/products" className="px-6 py-3 rounded-full border border-crimson text-crimson text-sm font-semibold hover:bg-crimson hover:text-white transition">Tiếp tục mua sắm</Link>
      </div>
    </div>
  );
}
