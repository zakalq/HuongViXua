"use client";
import Link from "next/link";
import ProductCard from "../../shared/ProductCard";
import { useShop } from "../../shared/shop";
import { Stars } from "../../shared/ui";
import BuyBox from "./BuyBox";
import Reviews from "./Reviews";

export default function ProductDetail({ slug }) {
  const { data } = useShop();
  const product = data.products.find((p) => p.slug === slug) || data.products[0];
  if (!product) return <main className="py-16 text-center text-ink-muted">Chưa có sản phẩm nào.</main>;
  const catLabel = data.categories[product.category] || "Bánh Truyền Thống";
  const related = data.products.filter((p) => p.id !== product.id && (p.category === product.category || p.region === product.region)).slice(0, 3);
  const crumb = "text-crimson hover:underline";

  return (
    <main>
      <section className="py-4 bg-cream-soft border-b border-crimson/10">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-xs flex flex-wrap items-center gap-2 text-ink-muted">
            <Link href="/" className={crumb}>Trang chủ</Link><span>/</span>
            <Link href="/products" className={crumb}>Tiệm Bánh</Link><span>/</span>
            <Link href={`/products?category=${encodeURIComponent(product.category)}`} className={crumb}>{catLabel}</Link><span>/</span>
            <span className="text-ink font-medium">{product.name}</span>
          </nav>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="relative bg-cream-card border border-crimson/15 rounded-3xl overflow-hidden shadow-heritage">
                <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
                {product.badge && <span className="absolute top-4 left-4 px-4 py-1.5 rounded-full text-xs font-semibold bg-crimson/95 text-gold-pale border border-gold-bright/35">{product.badge}</span>}
              </div>
              {product.tea_pairing && (
                <div className="mt-6 rounded-3xl bg-gradient-to-br from-[#1B362B] to-lotus-light border border-gold-bright/30 p-6 text-cream shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-gold-bright text-xl"><i className="fa-solid fa-mug-hot" /></div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-bright">Gợi Ý Ghép Trà Chuẩn Vị</div>
                      <h5 className="font-serif text-2xl font-bold text-white mt-0.5 mb-1">{product.tea_pairing.tea}</h5>
                      <p className="text-xs text-white/75 leading-relaxed">{product.tea_pairing.note}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cream-soft text-crimson border border-crimson/15">
                  <i className="fa-solid fa-location-dot mr-1" />{data.regions[product.region] || "Việt Nam"}
                </span>
                {(product.occasion || []).map((o) => <span key={o} className="px-3 py-1 rounded-full text-xs bg-white text-ink-muted border border-crimson/15">{o}</span>)}
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-crimson mb-2">{product.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-xs mb-5">
                <span className="flex items-center gap-1.5"><Stars rating={product.rating} /> <strong>{Number(product.rating).toFixed(1)}</strong></span>
                <a href="#reviews" className="text-ink-muted hover:text-crimson">({product.reviews_count} đánh giá)</a>
                <span className="text-emerald-700 font-medium"><i className="fa-solid fa-circle-check mr-1" />Làm mới hôm nay</span>
              </div>

              <BuyBox key={product.id} product={product} />

              {product.gift_eligible && (
                <div className="p-4 rounded-2xl bg-cream-soft border border-gold/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                  <div className="text-xs">
                    <div className="font-bold text-crimson"><i className="fa-solid fa-gift mr-1" />Có thể ghép vào Hộp Quà Tự Chọn!</div>
                    <div className="text-ink-muted mt-0.5">Kết hợp bánh này cùng 3 hoặc 5 vị khác trong hộp sơn mài & thiệp thư pháp.</div>
                  </div>
                  <Link href="/gift-box" className="shrink-0 px-4 py-2 rounded-full border border-crimson text-crimson text-xs font-semibold hover:bg-crimson hover:text-white transition text-center">Thiết kế hộp</Link>
                </div>
              )}

              <div className="bg-cream-card border border-crimson/15 rounded-2xl p-5">
                <div className="grid grid-cols-2 gap-4 text-xs pb-4 mb-4 border-b border-crimson/10">
                  <div><div className="text-ink-muted"><i className="fa-solid fa-box text-crimson mr-1" />Trọng lượng</div><div className="font-semibold text-ink mt-0.5">{product.weight}</div></div>
                  <div><div className="text-ink-muted"><i className="fa-regular fa-clock text-crimson mr-1" />Hạn sử dụng</div><div className="font-semibold text-ink mt-0.5">{product.shelf_life}</div></div>
                </div>
                <div className="text-xs">
                  <div className="font-semibold mb-2.5"><i className="fa-solid fa-leaf text-lotus mr-1" />Thành phần tự nhiên:</div>
                  <div className="flex flex-wrap gap-2">
                    {(product.ingredients || []).map((x) => <span key={x} className="px-3 py-1.5 rounded-full bg-cream-soft border border-crimson/10 text-ink">{x}</span>)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Reviews product={product} />

          {related.length > 0 && (
            <div className="mt-16 pt-12 border-t border-crimson/15">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson">Có Thể Bạn Sẽ Thích</span>
                  <h2 className="font-serif text-4xl font-bold text-crimson mt-1">Thức Bánh Cùng Hương Vị</h2>
                </div>
                <Link href="/products" className="text-sm font-semibold text-crimson hover:underline">Xem thêm <i className="fa-solid fa-arrow-right ml-1" /></Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
