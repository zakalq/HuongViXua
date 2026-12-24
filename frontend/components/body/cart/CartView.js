"use client";
import Link from "next/link";
import { useShop } from "../../shared/shop";
import { useHydrated } from "../../shared/store";
import { formatVnd } from "../../../lib/format";

const qtyBtn = "w-8 h-8 hover:bg-crimson-soft font-bold text-sm";

function EmptyCart() {
  return (
    <div className="bg-cream-card border border-crimson/15 rounded-3xl p-12 text-center max-w-xl mx-auto shadow-sm">
      <i className="fa-solid fa-bag-shopping text-6xl text-gold/60" />
      <h2 className="font-serif text-3xl font-bold text-crimson mt-4 mb-2">Giỏ bánh của bạn đang trống</h2>
      <p className="text-sm text-ink-muted mb-7">Hãy chọn cho mình vài chiếc bánh truyền thống mới ra lò hoặc tự tay ghép một hộp quà biếu nhé.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/products" className="px-6 py-3 rounded-full bg-crimson text-white text-sm font-semibold hover:bg-crimson-dark transition">Khám phá tiệm bánh</Link>
        <Link href="/gift-box" className="px-6 py-3 rounded-full border border-crimson text-crimson text-sm font-semibold hover:bg-crimson hover:text-white transition">Tự chọn hộp quà</Link>
      </div>
    </div>
  );
}

function CartRow({ item }) {
  const { updateQty, removeItem } = useShop();
  return (
    <div className="grid grid-cols-12 gap-4 items-center pb-5 border-b border-crimson/10">
      <div className="col-span-3 sm:col-span-2"><img src={item.image} alt={item.name} className="w-full aspect-square object-cover rounded-2xl" /></div>
      <div className="col-span-9 sm:col-span-5">
        {item.is_custom ? (
          <>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-gold-bright text-ink text-[11px] font-bold mb-1">Hộp quà tự thiết kế</span>
            <h6 className="font-bold text-sm">{item.name}</h6>
          </>
        ) : (
          <h6 className="font-bold text-sm"><Link href={`/products/${encodeURIComponent(item.slug)}`} className="text-ink hover:text-crimson">{item.name}</Link></h6>
        )}
        <div className="text-xs text-ink-muted mt-0.5">{item.variant}</div>
        <div className="text-xs font-semibold text-crimson mt-1">{formatVnd(item.price)} / món</div>
      </div>
      <div className="col-span-7 sm:col-span-3">
        <div className="inline-flex items-center rounded-full border border-crimson/20 bg-white overflow-hidden">
          <button type="button" aria-label="Giảm" className={qtyBtn} onClick={() => updateQty(item.key, item.quantity - 1)}>−</button>
          <span className="w-9 text-center text-xs font-bold">{item.quantity}</span>
          <button type="button" aria-label="Tăng" className={qtyBtn} onClick={() => updateQty(item.key, item.quantity + 1)}>+</button>
        </div>
      </div>
      <div className="col-span-5 sm:col-span-2 text-right">
        <div className="font-bold text-crimson text-sm mb-1">{formatVnd(item.price * item.quantity)}</div>
        <button type="button" className="text-xs text-ink-muted hover:text-crimson transition" onClick={() => removeItem(item.key)}>Xóa</button>
      </div>
    </div>
  );
}

export function Totals({ cart }) {
  return (
    <div className="space-y-2 text-xs pb-4 border-b border-crimson/10">
      <div className="flex justify-between"><span className="text-ink-muted">Tạm tính</span><span className="font-semibold">{formatVnd(cart.subtotal)}</span></div>
      <div className="flex justify-between"><span className="text-ink-muted">Phí vận chuyển</span><span>{cart.shipping === 0 ? <span className="text-emerald-700 font-semibold">Miễn phí</span> : formatVnd(cart.shipping)}</span></div>
      {cart.discount > 0 && <div className="flex justify-between text-emerald-700"><span>Ưu đãi ({cart.voucher.code})</span><span className="font-semibold">-{formatVnd(cart.discount)}</span></div>}
    </div>
  );
}

export default function CartView() {
  const { data, cart, applyVoucher, clearCart } = useShop();
  if (!useHydrated()) return null;
  if (!cart.items.length) return <EmptyCart />;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8">
        <div className="bg-cream-card border border-crimson/15 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-crimson/10">
            <h4 className="font-serif text-3xl font-bold text-crimson">Danh sách món bánh ({cart.count})</h4>
            <button type="button" className="text-xs text-ink-muted hover:text-crimson transition" onClick={() => confirm("Bạn muốn xóa toàn bộ sản phẩm trong giỏ?") && clearCart()}>
              <i className="fa-regular fa-trash-can mr-1" />Xóa tất cả
            </button>
          </div>
          <div className="space-y-5">{cart.items.map((item) => <CartRow key={item.key} item={item} />)}</div>
          <div className="mt-6 flex flex-wrap justify-between gap-3">
            <Link href="/products" className="px-5 py-2.5 rounded-full border border-crimson text-crimson text-xs font-semibold hover:bg-crimson hover:text-white transition"><i className="fa-solid fa-arrow-left mr-1.5" />Tiếp tục chọn bánh</Link>
            <Link href="/gift-box" className="px-5 py-2.5 rounded-full border border-ink/20 text-ink-muted text-xs font-semibold hover:border-crimson hover:text-crimson transition"><i className="fa-solid fa-gift mr-1.5" />Thiết kế thêm hộp quà</Link>
          </div>
        </div>
      </div>

      <div className="lg:col-span-4">
        <div className="bg-cream-card border border-crimson/15 rounded-3xl p-6 shadow-sm lg:sticky lg:top-24">
          <h4 className="font-serif text-3xl font-bold text-crimson mb-4">Tóm Tắt Đơn Hàng</h4>
          <form className="mb-4" onSubmit={(e) => { e.preventDefault(); applyVoucher(e.currentTarget.code.value); }}>
            <label htmlFor="voucherInput" className="block text-xs font-semibold mb-1.5">Mã ưu đãi</label>
            <div className="flex gap-2">
              <input type="text" id="voucherInput" name="code" key={cart.voucher?.code || ""} defaultValue={cart.voucher?.code || ""} className="flex-1 min-w-0 px-3.5 py-2 rounded-xl border border-crimson/20 bg-white text-xs uppercase focus:outline-none focus:border-crimson" placeholder="VD: HUONGXUA10" />
              <button type="submit" className="px-4 py-2 rounded-xl bg-crimson text-white text-xs font-semibold hover:bg-crimson-dark transition">Áp dụng</button>
            </div>
          </form>
          <div className="p-4 rounded-2xl bg-cream-soft mb-5 space-y-2.5">
            <div className="text-xs font-bold text-crimson"><i className="fa-solid fa-ticket mr-1" />Mã ưu đãi đang có:</div>
            {Object.values(data.vouchers).map((v) => (
              <div key={v.code} className="flex justify-between items-center gap-2">
                <div>
                  <span className="px-2 py-0.5 rounded bg-crimson text-white text-[11px] font-bold">{v.code}</span>
                  <div className="text-[11px] text-ink-muted mt-0.5">{v.label}</div>
                </div>
                <button type="button" onClick={() => applyVoucher(v.code)} className="shrink-0 px-3 py-1 rounded-full border border-crimson text-crimson text-xs font-semibold hover:bg-crimson hover:text-white transition">Dùng</button>
              </div>
            ))}
          </div>
          <Totals cart={cart} />
          <div className="flex justify-between items-center my-4">
            <span className="font-bold text-base">Tổng thanh toán</span>
            <span className="text-2xl font-bold text-crimson">{formatVnd(cart.total)}</span>
          </div>
          <Link href="/checkout" className="block w-full text-center py-3.5 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white text-sm font-semibold hover:shadow-lg transition btn-shimmer">
            Tiến hành thanh toán <i className="fa-solid fa-arrow-right ml-1.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
