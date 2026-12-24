"use client";
import { useState } from "react";

export function Stars({ rating }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-500 text-xs" aria-label={`Đánh giá ${Number(rating).toFixed(1)} trên 5 sao`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <i key={i} className={rating >= i ? "fa-solid fa-star" : rating >= i - 0.5 ? "fa-solid fa-star-half-stroke" : "fa-regular fa-star"} />
      ))}
    </span>
  );
}

export function usePages(items, perPage) {
  const [page, setPage] = useState(1);
  const total = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(page, total);
  return { slice: items.slice((current - 1) * perPage, current * perPage), page: current, total, setPage };
}

export function Pager({ page, total, setPage, dark = false }) {
  if (total <= 1) return null;
  const btn = "w-7 h-7 rounded-full border transition disabled:opacity-30 disabled:pointer-events-none " +
    (dark ? "border-gold-bright/40 text-gold-bright hover:bg-gold-bright hover:text-ink" : "border-gold/50 text-crimson hover:bg-crimson hover:text-white");
  return (
    <>
      <button type="button" className={btn} aria-label="Trang trước" disabled={page === 1} onClick={() => setPage(page - 1)}><i className="fa-solid fa-chevron-left" /></button>
      <span className={`text-xs ${dark ? "text-white/70" : "text-ink-muted"}`}>{page} / {total}</span>
      <button type="button" className={btn} aria-label="Trang sau" disabled={page === total} onClick={() => setPage(page + 1)}><i className="fa-solid fa-chevron-right" /></button>
    </>
  );
}
