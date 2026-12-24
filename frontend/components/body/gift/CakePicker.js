"use client";
import { useShop } from "../../shared/shop";
import { Pager, usePages } from "../../shared/ui";
import { formatVnd } from "../../../lib/format";

export default function CakePicker({ cakes, onPick, onAuto }) {
  const { data } = useShop();
  const pages = usePages(cakes, 6);
  return (
    <div className="bg-cream-card border border-crimson/15 rounded-3xl p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-crimson text-white text-xs font-bold">Bước 2</span>
          <h3 className="font-serif text-3xl font-bold text-crimson">Chọn Vị Bánh Cho Từng Ngăn</h3>
        </div>
        <button type="button" onClick={onAuto} className="px-3.5 py-1.5 rounded-full border border-crimson text-crimson text-xs font-semibold hover:bg-crimson hover:text-white transition">
          <i className="fa-solid fa-wand-magic-sparkles mr-1" />Gợi ý combo 3 miền tự động
        </button>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
        {pages.slice.map((cake) => (
          <div key={cake.id} className="group flex items-center gap-3 min-h-32 p-3 rounded-3xl border border-crimson/15 bg-white/75 backdrop-blur-md shadow-sm hover:border-gold/70 hover:bg-white/90 hover:shadow-heritage transition-all">
            <img src={cake.image} alt={cake.name} className="w-24 h-24 rounded-2xl object-cover shrink-0 shadow-sm" />
            <div className="min-w-0 flex-1">
              <div className="font-semibold text-base leading-snug truncate" title={cake.name}>{cake.name}</div>
              <div className="text-sm text-ink-muted mt-0.5">{data.regions[cake.region]} · {cake.weight}</div>
              <div className="flex justify-between items-center gap-2 mt-2">
                <span className="font-bold text-crimson text-base whitespace-nowrap">{formatVnd(cake.price)}</span>
                <button type="button" onClick={() => onPick(cake)} className="shrink-0 whitespace-nowrap px-4 py-1.5 rounded-full bg-crimson text-white text-sm font-semibold hover:bg-crimson-dark hover:shadow-md transition">+ Chọn</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center items-center gap-3 mt-4"><Pager {...pages} /></div>
    </div>
  );
}
