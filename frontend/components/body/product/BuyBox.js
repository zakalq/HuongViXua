"use client";
import { useState } from "react";
import { useShop } from "../../shared/shop";
import { formatVnd } from "../../../lib/format";

const clamp = (n) => Math.max(1, Math.min(99, parseInt(n, 10) || 1));

export default function BuyBox({ product }) {
  const { addToCart } = useShop();
  const [index, setIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const variants = product.variants || [{ label: product.weight, price: product.price }];
  return (
    <>
      <div className="flex items-baseline gap-3 pb-5 mb-5 border-b border-crimson/15">
        <span className="text-4xl font-bold text-crimson">{formatVnd(variants[index].price)}</span>
        {product.old_price && <span className="text-lg text-ink-muted line-through">{formatVnd(product.old_price)}</span>}
      </div>
      <p className="text-sm text-ink-muted leading-relaxed mb-6">{product.description}</p>
      <form onSubmit={(e) => { e.preventDefault(); addToCart(product.id, index, clamp(qty), true); }} className="space-y-5 mb-6">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-ink mb-2">Chọn quy cách / phân loại</div>
          <div className="flex flex-wrap gap-2.5">
            {variants.map((v, i) => (
              <label key={v.label} className={`cursor-pointer px-4 py-2.5 rounded-2xl border-2 transition ${i === index ? "border-crimson bg-crimson-soft" : "border-crimson/15 bg-white hover:border-crimson"}`}>
                <input type="radio" name="variant" className="sr-only" checked={i === index} onChange={() => setIndex(i)} />
                <div className="text-xs font-semibold text-ink">{v.label}</div>
                <div className="text-xs font-bold text-crimson">{formatVnd(v.price)}</div>
              </label>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label htmlFor="detailQty" className="block text-xs font-semibold mb-1.5">Số lượng</label>
            <div className="inline-flex items-center rounded-full border border-crimson/25 bg-white overflow-hidden">
              <button type="button" aria-label="Giảm" onClick={() => setQty(clamp(clamp(qty) - 1))} className="w-10 h-11 hover:bg-crimson-soft text-ink font-bold">−</button>
              <input type="number" id="detailQty" value={qty} onChange={(e) => setQty(e.target.value)} min="1" max="99" className="w-12 text-center text-sm font-bold focus:outline-none" />
              <button type="button" aria-label="Tăng" onClick={() => setQty(clamp(clamp(qty) + 1))} className="w-10 h-11 hover:bg-crimson-soft text-ink font-bold">+</button>
            </div>
          </div>
          <button type="submit" className="flex-1 min-w-[200px] py-3.5 px-6 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white font-semibold text-sm hover:shadow-lg transition btn-shimmer">
            <i className="fa-solid fa-bag-shopping mr-2" />Thêm vào giỏ bánh
          </button>
        </div>
      </form>
    </>
  );
}
