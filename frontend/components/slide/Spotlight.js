"use client";
import { useEffect, useState } from "react";
import { useShop } from "../shared/shop";
import { formatVnd } from "../../lib/format";

export default function Spotlight() {
  const { data, findProduct, addToCart, setOverlay } = useShop();
  const list = ["HVX-0002", "HVX-0001", "HVX-0004"].map(findProduct).filter(Boolean);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (list.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % list.length), 5500);
    return () => clearInterval(t);
  }, [list.length]);

  const p = list[index];
  if (!p) return null;
  return (
    <div className="lg:col-span-5">
                        <div className="relative max-w-md mx-auto rounded-[26px] bg-[#FFFAF0]/10 backdrop-blur-xl border border-gold-bright/35 p-5 text-white shadow-2xl animate-float">
                            <div className="absolute -top-4 -right-3 w-[74px] h-[74px] rounded-full bg-gradient-to-br from-gold-bright to-gold text-ink flex flex-col items-center justify-center text-[10px] font-bold uppercase leading-tight text-center shadow-lg border-2 border-dashed border-crimson-dark/45 rotate-12">
                                <span>Ra lò</span>
                                <span className="text-sm">Mới</span>
                                <span>Hôm nay</span>
                            </div>

                            <img src={p.image} alt={p.name} className="w-full aspect-[4/3] object-cover rounded-2xl border border-gold-bright/25 mb-3.5" />

                            <div className="flex justify-between items-center text-xs mb-1">
                                <span className="text-gold-bright font-semibold">{p.badge || 'Tuyển chọn'} · {data.regions[p.region]}</span>
                                <span className="text-amber-400 font-semibold"><i className="fa-solid fa-star mr-1"></i><span>{Number(p.rating).toFixed(1)}</span></span>
                            </div>
                            <h3 className="font-serif text-2xl font-bold text-white mb-1">{p.name}</h3>
                            <p className="text-xs text-white/65 line-clamp-2 mb-4">{p.short_desc}</p>

                            <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/15">
                                <div>
                                    <div className="text-xl font-bold text-gold-bright leading-none">{formatVnd(p.price)}</div>
                                    <div className="text-[11px] text-white/60 mt-0.5">{p.weight}</div>
                                </div>
                                <div className="flex gap-2">
                                    <button type="button" onClick={() => setOverlay({ quickView: p.id })} className="px-3.5 py-2 rounded-full border border-white/50 text-white text-xs font-medium hover:bg-white hover:text-ink transition">Xem nhanh</button>
                                    <button type="button" onClick={() => addToCart(p.id, 0, 1, true)} className="px-3.5 py-2 rounded-full bg-gradient-to-r from-gold-bright to-gold text-ink text-xs font-bold hover:shadow-gold transition"><i className="fa-solid fa-bag-shopping mr-1"></i>Đặt ngay</button>
                                </div>
                            </div>

                            <div className="flex justify-center gap-2 mt-4">
          {list.map((item, i) => (
            <button key={item.id} type="button" onClick={() => setIndex(i)} aria-label={`Xem bánh ${i + 1}`} className={`h-2 rounded-full transition-all duration-300 ${i === index ? "w-7 bg-gold-bright" : "w-2.5 bg-white/35 hover:bg-white/60"}`} />
          ))}
        </div>
                        </div>
                    </div>
  );
}
