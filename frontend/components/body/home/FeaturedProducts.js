"use client";
import Link from "next/link";
import { useState } from "react";
import ProductCard from "../../shared/ProductCard";
import { useShop } from "../../shared/shop";

const TABS = [["featured", "Nổi bật nhất"], ["-tet", "Bánh Tết"], ["-trung-thu", "Trung Thu"], ["-cuoi-hoi", "Cưới Hỏi"], ["-thuong-tra", "Thưởng Trà"]];

export default function FeaturedProducts() {
  const { data } = useShop();
  const [cat, setCat] = useState("featured");
  const items = cat === "featured" ? data.products.filter((p) => p.featured).slice(0, 6) : data.products.filter((p) => p.category.endsWith(cat));
  return (
    <>
          {/* BỘ SƯU TẬP BÁNH + TAB LỌC NHANH */}
          <section className="py-16 heritage-pattern-bg">
              <div className="max-w-7xl mx-auto px-4">
                  <div className="text-center mb-10 reveal">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-crimson mb-2">
                          <i className="fa-solid fa-sparkles text-gold"></i>Tinh Hoa Tuyển Chọn{" "}
                      </span>
                      <h2 className="font-serif text-4xl md:text-5xl font-bold text-crimson">Thức Bánh Cổ Truyền Nổi Bật</h2>
                      <div className="flex items-center justify-center gap-3 my-4 max-w-xs mx-auto">
                          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold to-transparent"></span>
                          <i className="fa-solid fa-fan text-gold text-sm"></i>
                          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold to-transparent"></span>
                      </div>
                      <p className="text-sm text-ink-muted max-w-xl mx-auto mb-7">
                          Chọn danh mục bên dưới để khám phá nhanh từng dòng bánh — bấm biểu tượng mắt để <strong>Xem nhanh</strong> hoặc trái tim để <strong>Lưu yêu thích</strong>.
                      </p>

                      <div className="flex flex-wrap justify-center gap-2">
              {TABS.map(([key, label]) => (
                <button key={key} type="button" onClick={() => setCat(key)} className={`px-5 py-2 rounded-full text-sm font-medium transition ${cat === key ? "bg-gradient-to-r from-crimson to-crimson-dark text-white shadow-md" : "bg-cream-card border border-crimson/15 text-ink hover:border-crimson hover:text-crimson"}`}>{label}</button>
              ))}
            </div>
      </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>

                  <div className="text-center mt-12 reveal">
                      <Link href="/products" className="inline-flex items-center px-8 py-3.5 rounded-full border-2 border-crimson text-crimson font-semibold text-sm hover:bg-crimson hover:text-white transition">
                          {" "}Xem toàn bộ 12 thức bánh <i className="fa-solid fa-arrow-right ml-2"></i>
                      </Link>
                  </div>
              </div>
          </section>
    </>
  );
}
