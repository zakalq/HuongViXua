"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useShop } from "./shop";
import { Stars } from "./ui";
import { formatVnd } from "../../lib/format";

const closeBtn = "w-9 h-9 rounded-full hover:bg-crimson-soft text-ink-muted hover:text-crimson transition";

function Close({ onClick }) {
  return <button type="button" className={closeBtn} aria-label="Đóng" onClick={onClick}><i className="fa-solid fa-xmark" /></button>;
}

function Modal({ onClose, className, children }) {
  return (
    <div className="flex fixed inset-0 z-50 items-center justify-center p-4 bg-ink/60 backdrop-blur-sm" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`animate-pop bg-cream-card border border-gold/40 rounded-3xl w-full p-6 shadow-2xl ${className}`}>{children}</div>
    </div>
  );
}

function Drawer({ open, onClose, title, subtitle, children }) {
  return (
    <div className={`fixed inset-0 z-50 transition-[visibility] duration-300 ${open ? "visible" : "invisible"}`}>
      <div className={`fixed inset-0 bg-ink/50 transition-opacity duration-300 ${open ? "" : "opacity-0"}`} onClick={onClose} />
      <aside className={`fixed right-0 top-0 bottom-0 w-full max-w-md bg-cream shadow-2xl transition-transform duration-300 flex flex-col ${open ? "" : "translate-x-full"}`}>
        <div className="p-5 border-b border-crimson/15 flex items-center justify-between bg-cream-card">
          <div>
            <h5 className="font-serif text-2xl font-bold text-crimson">{title}</h5>
            <p className="text-xs text-ink-muted">{subtitle}</p>
          </div>
          <Close onClick={onClose} />
        </div>
        {children}
      </aside>
    </div>
  );
}

function Empty({ icon, title, text, onClose }) {
  return (
    <div className="text-center py-14 px-4">
      <i className={`${icon} text-5xl text-gold/50`} />
      <p className="mt-4 mb-1 font-semibold text-ink">{title}</p>
      <p className="text-ink-muted text-sm mb-6">{text}</p>
      <Link href="/products" onClick={onClose} className="inline-flex items-center px-6 py-2.5 rounded-full bg-crimson text-white text-sm font-medium hover:bg-crimson-dark transition">Khám phá tiệm bánh</Link>
    </div>
  );
}

function Search({ onClose }) {
  const router = useRouter();
  const submit = (e) => {
    e.preventDefault();
    onClose();
    router.push(`/products?q=${encodeURIComponent(new FormData(e.currentTarget).get("q"))}`);
  };
  return (
    <Modal onClose={onClose} className="max-w-2xl">
      <div className="flex items-center justify-between mb-4">
        <h5 className="font-serif text-2xl font-bold text-crimson">Tìm kiếm thức bánh cổ truyền</h5>
        <Close onClick={onClose} />
      </div>
      <form onSubmit={submit} className="flex flex-col sm:flex-row gap-2">
        <input type="text" name="q" autoFocus className="flex-1 px-4 py-3 rounded-xl border border-crimson/25 bg-white text-sm focus:outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15" placeholder="Nhập tên bánh: Bánh chưng, bánh cốm, bánh pía, hạt sen..." />
        <button type="submit" className="px-6 py-3 rounded-xl bg-crimson text-white text-sm font-semibold hover:bg-crimson-dark transition"><i className="fa-solid fa-magnifying-glass mr-1.5" />Tìm ngay</button>
      </form>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-ink-muted">Gợi ý:</span>
        {[["Bánh chưng", "Bánh chưng"], ["Hạt sen", "Hạt sen"], ["Cốm", "Bánh cốm"], ["Pía", "Bánh Pía"]].map(([q, label]) => (
          <Link key={q} onClick={onClose} href={`/products?q=${encodeURIComponent(q)}`} className="px-3 py-1 rounded-full bg-cream-soft text-ink hover:bg-crimson hover:text-white transition">{label}</Link>
        ))}
      </div>
    </Modal>
  );
}

function QuickView({ product, onClose }) {
  const { data, addToCart } = useShop();
  const [index, setIndex] = useState(0);
  const variants = product.variants || [{ label: product.weight, price: product.price }];
  return (
    <Modal onClose={onClose} className="max-w-3xl max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson"><i className="fa-solid fa-sparkles mr-1 text-gold" />Xem Nhanh Thức Bánh</span>
        <Close onClick={onClose} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="relative rounded-2xl overflow-hidden bg-cream-soft aspect-square">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          {product.badge && <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-crimson/90 text-gold-pale border border-gold-bright/30">{product.badge}</span>}
        </div>
        <div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-cream-soft text-crimson border border-crimson/15 mb-2">
            <i className="fa-solid fa-location-dot" />{data.regions[product.region] || "Việt Nam"}
          </span>
          <h3 className="font-serif text-3xl font-bold text-crimson mb-1">{product.name}</h3>
          <div className="text-sm mb-2 flex items-center gap-2"><Stars rating={product.rating} /> <span className="text-ink-muted text-xs">({product.reviews_count} đánh giá)</span></div>
          <div className="text-2xl font-bold text-crimson mb-3">{formatVnd(variants[index].price)}</div>
          <p className="text-sm text-ink-muted mb-4">{product.short_desc}</p>
          <div className="mb-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">Chọn quy cách</div>
            <div className="flex flex-wrap gap-2">
              {variants.map((v, i) => (
                <label key={v.label} className={`cursor-pointer px-3 py-2 rounded-xl border text-xs font-semibold transition ${i === index ? "border-crimson bg-crimson-soft text-crimson" : "border-crimson/15 bg-white text-ink hover:border-crimson"}`}>
                  <input type="radio" name="qv_variant" className="sr-only" checked={i === index} onChange={() => setIndex(i)} />
                  {v.label}
                </label>
              ))}
            </div>
          </div>
          {product.tea_pairing && (
            <div className="p-3 rounded-xl bg-lotus-soft text-lotus text-xs mb-4">
              <i className="fa-solid fa-mug-hot mr-1" /><strong>Ghép trà ngon:</strong> {product.tea_pairing.tea}
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <button type="button" className="flex-1 py-2.5 px-5 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white text-sm font-medium hover:shadow-lg transition btn-shimmer" onClick={() => { onClose(); addToCart(product.id, index, 1, true); }}>
              <i className="fa-solid fa-bag-shopping mr-1.5" />Thêm vào giỏ bánh
            </button>
            <Link onClick={onClose} href={`/products/${encodeURIComponent(product.slug)}`} className="py-2.5 px-4 rounded-full border border-crimson text-crimson text-sm font-medium hover:bg-crimson hover:text-white transition">Chi tiết</Link>
          </div>
        </div>
      </div>
    </Modal>
  );
}

function WishlistDrawer({ open, onClose }) {
  const { wishlist, findProduct, addToCart, toggleWishlist } = useShop();
  const products = wishlist.map(findProduct).filter(Boolean);
  return (
    <Drawer open={open} onClose={onClose} title="Bánh Yêu Thích" subtitle={`${wishlist.length} thức bánh đã lưu`}>
      <div className="flex-1 overflow-y-auto p-5">
        {!products.length ? <Empty icon="fa-regular fa-heart" title="Chưa có món bánh yêu thích" text="Bấm biểu tượng trái tim trên bất kỳ món bánh nào để lưu lại nhé!" onClose={onClose} /> : (
          <div className="space-y-4">
            {products.map((p) => (
              <div key={p.id} className="flex gap-3 items-center pb-4 border-b border-crimson/10">
                <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                <div className="min-w-0 flex-1">
                  <Link onClick={onClose} href={`/products/${encodeURIComponent(p.slug)}`} className="font-semibold text-sm text-ink hover:text-crimson block truncate">{p.name}</Link>
                  <div className="text-crimson font-bold text-sm mb-2">{formatVnd(p.price)}</div>
                  <div className="flex gap-2">
                    <button type="button" className="px-3 py-1 rounded-full bg-crimson text-white text-xs font-medium hover:bg-crimson-dark transition" onClick={() => addToCart(p.id)}>+ Giỏ</button>
                    <button type="button" className="px-2.5 py-1 rounded-full border border-ink/20 text-ink-muted text-xs hover:border-crimson hover:text-crimson transition" onClick={() => toggleWishlist(p.id)}>Bỏ lưu</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Drawer>
  );
}

function CartDrawer({ open, onClose }) {
  const { cart, data, removeItem } = useShop();
  const threshold = data.site.freeShippingThreshold;
  return (
    <Drawer open={open} onClose={onClose} title="Giỏ Bánh Của Bạn" subtitle={`${cart.count} món bánh trong giỏ`}>
      <div className="px-5 py-3 bg-cream-soft border-b border-crimson/10">
        {cart.subtotal >= threshold ? (
          <div className="text-emerald-700 font-medium text-xs"><i className="fa-solid fa-circle-check mr-1" />Tuyệt vời! Đơn hàng đã được <strong>miễn phí vận chuyển</strong>.</div>
        ) : (
          <>
            <div className="text-ink-muted text-xs">Mua thêm <strong className="text-crimson">{formatVnd(cart.freeShipLeft)}</strong> để được <strong>miễn phí vận chuyển</strong>.</div>
            <div className="w-full h-1.5 bg-crimson/15 rounded-full overflow-hidden mt-1.5"><div className="h-full bg-crimson rounded-full transition-all duration-300" style={{ width: `${Math.min(100, Math.round((cart.subtotal / threshold) * 100))}%` }} /></div>
          </>
        )}
      </div>
      <div className="flex-1 overflow-y-auto p-5">
        {!cart.items.length ? <Empty icon="fa-solid fa-bag-shopping" title="Giỏ bánh của bạn đang trống" text="Hãy khám phá những thức bánh cổ truyền mới ra lò hôm nay nhé!" onClose={onClose} /> : (
          <div className="space-y-4">
            {cart.items.map((item) => (
              <div key={item.key} className="flex gap-3 items-start pb-4 border-b border-crimson/10">
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                <div className="min-w-0 flex-1">
                  <h6 className="font-semibold text-sm text-ink truncate">{item.name}</h6>
                  <p className="text-ink-muted text-xs line-clamp-2 mb-1.5">{item.variant}</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-crimson text-xs">{formatVnd(item.price)} × {item.quantity}</span>
                    <button type="button" className="text-ink-muted hover:text-crimson text-xs transition" title="Xóa" aria-label="Xóa" onClick={() => removeItem(item.key)}><i className="fa-regular fa-trash-can" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="p-5 border-t border-crimson/15 bg-white space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-ink-muted">Tạm tính</span>
          <span className="text-xl font-bold text-crimson">{formatVnd(cart.subtotal)}</span>
        </div>
        <Link href="/checkout" onClick={onClose} className={`block w-full text-center py-3 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white text-sm font-semibold hover:shadow-lg transition ${cart.items.length ? "" : "pointer-events-none opacity-50"}`}>
          Tiến hành đặt hàng <i className="fa-solid fa-arrow-right ml-1" />
        </Link>
        <Link href="/cart" onClick={onClose} className="block w-full text-center py-2.5 rounded-full border border-crimson text-crimson text-sm font-semibold hover:bg-crimson hover:text-white transition">Xem giỏ hàng chi tiết</Link>
      </div>
    </Drawer>
  );
}

export default function Overlays() {
  const { overlay, setOverlay, findProduct, toasts, closeToast } = useShop();
  const path = usePathname();
  const close = () => setOverlay(null);
  const quick = overlay?.quickView && findProduct(overlay.quickView);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", !!overlay);
    const onKey = (e) => e.key === "Escape" && setOverlay(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [overlay, setOverlay]);

  // Hiệu ứng hiện dần khi cuộn tới, chạy lại mỗi khi đổi trang.
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); }
    }), { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [path]);

  return (
    <>
      {overlay === "search" && <Search onClose={close} />}
      {quick && <QuickView key={quick.id} product={quick} onClose={close} />}
      <WishlistDrawer open={overlay === "wishlist"} onClose={close} />
      <CartDrawer open={overlay === "cart"} onClose={close} />
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 max-w-sm" role="status">
        {toasts.map((t) => (
          <div key={t.id} className={`animate-pop flex items-center gap-2.5 px-4 py-3 rounded-2xl text-white text-sm shadow-xl border border-gold-bright/30 ${t.ok ? "bg-lotus" : "bg-crimson"}`}>
            <i className={`fa-solid ${t.ok ? "fa-circle-check text-gold-bright" : "fa-circle-exclamation"}`} />
            <span className="flex-1">{t.message}</span>
            <button type="button" className="text-white/70 hover:text-white ml-2" aria-label="Đóng" onClick={() => closeToast(t.id)}>×</button>
          </div>
        ))}
      </div>
    </>
  );
}
