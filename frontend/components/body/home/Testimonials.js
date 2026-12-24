"use client";
import { useShop } from "../../shared/shop";
import { KEYS, useStored } from "../../shared/store";
import { Stars } from "../../shared/ui";
import { formatDateVi } from "../../../lib/format";

export default function Testimonials() {
  const { data } = useShop();
  const reviews = useStored(KEYS.reviews, null) || data.defaultReviews;
  return (
    <section className="py-16 heritage-pattern-bg">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-10 reveal">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson">Lời Khen Từ Thực Khách</span>
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-crimson mt-1">Khách Hàng Nói Gì Về Hương Vị Xưa</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((rev, i) => (
            <div key={rev.id || i} className="bg-cream-card border border-crimson/15 rounded-2xl p-6 flex flex-col shadow-sm">
              <div className="mb-3"><Stars rating={rev.rating} /></div>
              <p className="text-sm text-ink-muted italic flex-1 mb-5">“{rev.comment}”</p>
              <div className="flex items-center justify-between pt-3 border-t border-crimson/10">
                <div>
                  <div className="font-semibold text-sm text-ink">{rev.name}</div>
                  <div className="text-xs text-emerald-700"><i className="fa-solid fa-circle-check mr-1" />Đã mua hàng</div>
                </div>
                <div className="text-xs text-ink-muted">{formatDateVi(rev.date)}</div>
              </div>
            </div>
          ))}
        </div></div></section>
  );
}
