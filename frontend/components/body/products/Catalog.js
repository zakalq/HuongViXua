"use client";
import { useState } from "react";
import ProductCard from "../../shared/ProductCard";
import ProductsBanner from "../../slide/ProductsBanner";
import FilterForm from "./FilterForm";
import { useShop } from "../../shared/shop";

export const EMPTY_FILTERS = { q: "", category: "", region: "", occasion: "", priceMax: 0 };
const SORTS = {
  featured: (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0),
  price_asc: (a, b) => a.price - b.price,
  price_desc: (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
};

export default function Catalog({ initial, initialSort }) {
  const { data } = useShop();
  const [filters, setFilters] = useState(initial);
  const [sort, setSort] = useState(SORTS[initialSort] ? initialSort : "featured");
  const [page, setPage] = useState(1);
  const [version, setVersion] = useState(0); // đổi key để form lọc nạp lại giá trị khi "Đặt lại"

  const { q, category, region, occasion, priceMax } = filters;
  const list = data.products.filter((p) =>
    (!q || `${p.name} ${p.short_desc} ${p.description}`.toLowerCase().includes(q.toLowerCase())) &&
    (!category || p.category === category) &&
    (!region || p.region === region) &&
    (!occasion || (p.occasion || []).includes(occasion)) &&
    (!priceMax || p.price <= priceMax)
  ).sort(SORTS[sort]);
  const perPage = 6;
  const total = Math.max(1, Math.ceil(list.length / perPage));
  const current = Math.min(page, total);
  const slice = list.slice((current - 1) * perPage, current * perPage);
  const heading = data.categories[category] || (data.regions[region] ? "Đặc Sản Bánh " + data.regions[region] : "Kho Tàng Bánh Truyền Thống");

  const apply = (next) => { setFilters(next); setPage(1); };
  function reset() {
    apply(EMPTY_FILTERS);
    setSort("featured");
    setVersion(version + 1);
  }

  return (
    <main>
      <ProductsBanner heading={heading} />
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <aside className="lg:col-span-3">
              <FilterForm key={version} filters={filters} onApply={apply} onReset={reset} />
            </aside>
            <div className="lg:col-span-9">
              <div className="bg-cream-card border border-crimson/15 rounded-2xl p-4 mb-6 flex flex-wrap items-center justify-between gap-3 shadow-sm">
                <div className="text-sm text-ink-muted">
                  Hiển thị <strong className="text-ink">{slice.length}</strong> / <strong className="text-crimson">{list.length}</strong> thức bánh phù hợp
                  {q && <> cho từ khóa <strong>&quot;{q}&quot;</strong></>}
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="sortSelect" className="text-xs text-ink-muted whitespace-nowrap">Sắp xếp:</label>
                  <select id="sortSelect" value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} className="px-3 py-1.5 rounded-xl border border-crimson/20 bg-white text-xs font-medium focus:outline-none focus:border-crimson">
                    <option value="featured">Nổi bật nhất</option>
                    <option value="price_asc">Giá thấp đến cao</option>
                    <option value="price_desc">Giá cao đến thấp</option>
                    <option value="rating">Đánh giá cao nhất</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {slice.length ? slice.map((p) => <ProductCard key={p.id} product={p} />) : (
                  <div className="col-span-full bg-cream-card border border-crimson/15 rounded-3xl p-12 text-center">
                    <i className="fa-solid fa-magnifying-glass text-4xl text-gold" />
                    <h4 className="font-serif text-3xl font-bold text-crimson mt-4 mb-2">Chưa tìm thấy thức bánh phù hợp</h4>
                    <p className="text-sm text-ink-muted mb-6">Thử thay đổi bộ lọc vùng miền, khoảng giá hoặc từ khóa khác nhé.</p>
                    <button type="button" onClick={reset} className="px-6 py-2.5 rounded-full bg-crimson text-white text-sm font-semibold">Xem tất cả bánh</button>
                  </div>
                )}
              </div>

              {total > 1 && (
                <nav aria-label="Phân trang" className="mt-10 flex flex-wrap justify-center gap-2">
                  {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
                    <button key={n} type="button" aria-current={n === current ? "page" : undefined} onClick={() => { setPage(n); window.scrollTo({ top: 180, behavior: "smooth" }); }} className={`w-10 h-10 rounded-full text-sm font-semibold border transition ${n === current ? "bg-crimson border-crimson text-white shadow" : "bg-cream-card border-crimson/20 text-crimson hover:bg-crimson-soft"}`}>{n}</button>
                  ))}
                </nav>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
