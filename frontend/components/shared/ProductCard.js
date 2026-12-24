"use client";
import Link from "next/link";
import { useShop } from "./shop";
import { Stars } from "./ui";
import { formatVnd } from "../../lib/format";

export default function ProductCard({ product }) {
  const { data, wishlist, toggleWishlist, setOverlay, addToCart } = useShop();
  const loved = wishlist.includes(product.id);
  const off = product.old_price > product.price ? Math.round((1 - product.price / product.old_price) * 100) : 0;
  const href = `/products/${encodeURIComponent(product.slug)}`;
  const round = "w-9 h-9 rounded-full border shadow-md backdrop-blur-sm flex items-center justify-center text-sm transition hover:scale-110 hover:bg-crimson hover:text-white hover:border-crimson";
  return (
    <article className="group bg-cream-card border border-crimson/15 rounded-3xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-heritage-hover hover:border-gold/50">
      <div className="relative aspect-square overflow-hidden bg-cream-soft">
        <Link href={href} className="block w-full h-full">
          <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        </Link>
        {product.badge && <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-gradient-to-r from-crimson/95 to-crimson-dark/95 text-gold-pale border border-gold-bright/35 backdrop-blur-sm">{product.badge}</span>}
        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-cream-card/90 backdrop-blur-sm text-ink shadow-sm">
          <i className="fa-solid fa-location-dot text-crimson mr-1" />{data.regions[product.region] || "Việt Nam"}
        </span>
        <div className="absolute top-3.5 right-3.5 flex flex-col gap-2">
          <button type="button" className={`${round} ${loved ? "bg-crimson text-white border-crimson" : "bg-cream-card/95 text-ink border-crimson/15"}`} title="Lưu yêu thích" onClick={() => toggleWishlist(product.id)}>
            <i className={`${loved ? "fa-solid" : "fa-regular"} fa-heart`} />
          </button>
          <button type="button" className={`${round} border-crimson/15 bg-cream-card/95 text-ink`} title="Xem nhanh" onClick={() => setOverlay({ quickView: product.id })}>
            <i className="fa-regular fa-eye" />
          </button>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-xs text-ink-muted mb-1.5">
          <span className="truncate">{data.categories[product.category] || "Bánh Truyền Thống"}</span>
          <span className="shrink-0 flex items-center gap-1"><Stars rating={product.rating} /> <span>({product.reviews_count})</span></span>
        </div>
        <h3 className="mb-2">
          <Link href={href} className="font-serif text-[1.38rem] font-bold leading-snug text-ink hover:text-crimson transition">{product.name}</Link>
        </h3>
        <p className="text-xs text-ink-muted mb-4 flex-1 line-clamp-2 leading-relaxed">{product.short_desc}</p>
        <div className="flex items-center justify-between gap-2 pt-3 border-t border-crimson/10 mt-auto">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg text-crimson leading-none">{formatVnd(product.price)}</span>
              {off > 0 && <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">-{off}%</span>}
            </div>
            {product.old_price
              ? <div className="text-xs text-ink-muted line-through mt-0.5">{formatVnd(product.old_price)}</div>
              : <div className="text-xs text-ink-muted mt-0.5">{product.weight}</div>}
          </div>
          <button type="button" className="px-4 py-2 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white text-xs font-semibold hover:shadow-lg transition btn-shimmer" onClick={() => addToCart(product.id)}>
            <i className="fa-solid fa-bag-shopping mr-1" />Thêm
          </button>
        </div>
      </div>
    </article>
  );
}
