import { useState } from "react";
import { formatVnd } from "../../../lib/format";
import { BOX_FEE, TEA_FEE } from "../../../lib/cart";
import { GLASS_COLORS, giftBoxImage } from "./glass";

export default function BoxPreview({ size, style, glassColor, slots, includeTea, message, sender, onRemove, onSwap, onClear }) {
  const [drag, setDrag] = useState(null); // { from, over, x, y, dx, dy }
  // Pointer event thay cho HTML5 drag-and-drop để kéo được cả trên điện thoại.
  const slotAt = (e) => {
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-slot]");
    return el ? Number(el.dataset.slot) : null;
  };
  const swap = (a, b) => b !== null && a !== b && b >= 0 && b < size && onSwap(a, b);
  const dragProps = (i) => ({
    tabIndex: 0,
    role: "group",
    "aria-label": `Ngăn ${i + 1}: ${slots[i].name}. Kéo hoặc dùng phím mũi tên trái, phải để đổi chỗ`,
    onPointerDown: (e) => {
      if (e.button !== 0 || e.target.closest("button")) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      setDrag({ from: i, over: i, x: e.clientX, y: e.clientY, dx: 0, dy: 0 });
    },
    onPointerMove: (e) => drag && setDrag({ ...drag, over: slotAt(e), dx: e.clientX - drag.x, dy: e.clientY - drag.y }),
    // Bánh đang kéo chạy theo con trỏ; pointer-events none để tìm được ngăn nằm bên dưới.
    style: drag?.from === i ? { transform: `translate(${drag.dx}px, ${drag.dy}px) scale(1.05)`, zIndex: 10, pointerEvents: "none" } : undefined,
    onPointerUp: (e) => { if (drag) swap(drag.from, slotAt(e)); setDrag(null); },
    onPointerCancel: () => setDrag(null),
    onKeyDown: (e) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!step || e.target !== e.currentTarget) return;
      e.preventDefault();
      swap(i, i + step);
      e.currentTarget.parentElement.children[i + step]?.focus();
    },
  });
  const cakes = slots.filter(Boolean);
  const sum = cakes.reduce((s, c) => s + c.price, 0);
  const total = BOX_FEE[size] + (includeTea ? TEA_FEE : 0) + sum;
  const remaining = size - cakes.length;
  const selectedGlass = GLASS_COLORS.find((color) => color.id === glassColor) || GLASS_COLORS[0];
  return (
    <div className="bg-cream-card border border-crimson/15 rounded-3xl p-6 shadow-heritage lg:sticky lg:top-24">
      <div className="flex items-center justify-between mb-1">
        <h4 className="font-serif text-3xl font-bold text-crimson">Hộp Quà Của Bạn</h4>
        <span className="px-3 py-1 rounded-full bg-cream-soft border border-crimson/15 text-crimson text-xs font-bold">{cakes.length} / {size} bánh</span>
      </div>
      <p className="text-xs text-ink-muted mb-4">Chất liệu: <strong className="text-ink">{style}</strong><span className="mx-1.5">·</span>Kính: <strong className="text-ink">{selectedGlass.name}</strong></p>

      <div className="relative aspect-square rounded-2xl overflow-hidden border-2 border-gold/60 shadow-md mb-4 bg-cream-soft">
        <img src={giftBoxImage(style, glassColor)} alt={`Hộp quà ${style} kính mờ ${selectedGlass.name}`} className="w-full h-full object-cover transition-opacity duration-300" />
        <span className="absolute bottom-2.5 left-2.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-ink/75 text-gold-pale backdrop-blur-sm border border-gold-bright/30">
          {style} · Kính {selectedGlass.name}
        </span>
      </div>

      <div className="liquid-glass-box relative overflow-hidden p-3.5 rounded-2xl border-2 border-gold shadow-inner mb-4" style={{ "--glass-tint": selectedGlass.tint }}>
        <div className={`relative z-10 grid gap-3 ${size === 6 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"}`}>
          {Array.from({ length: size }, (_, i) => slots[i] ? (
            <div key={i} data-slot={i} {...dragProps(i)} className={`liquid-glass-slot relative aspect-square rounded-2xl border-2 border-gold-bright p-2 flex flex-col items-center justify-center text-center shadow-md touch-none select-none cursor-grab active:cursor-grabbing ${drag?.from === i ? "opacity-90" : drag?.over === i ? "ring-4 ring-gold-bright" : ""}`}>
              <button type="button" onClick={() => onRemove(i)} className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-crimson text-white text-xs flex items-center justify-center hover:bg-crimson-dark" title="Bỏ vị này" aria-label="Bỏ vị này">×</button>
              <img src={slots[i].image} alt={slots[i].name} draggable={false} className="w-2/3 h-2/3 object-cover rounded-xl shadow-sm" />
              <div className="text-[11px] font-semibold truncate w-full mt-1">{slots[i].name}</div>
            </div>
          ) : (
            <div key={i} data-slot={i} className={`${drag && drag.over === i ? "ring-4 ring-gold-bright " : ""}liquid-glass-empty aspect-square rounded-2xl border-2 border-dashed border-gold-bright/80 p-2 flex flex-col items-center justify-center text-center shadow-inner`}>
              <i className="fa-solid fa-circle-plus text-gold text-xl opacity-90" />
              <span className="text-[11px] text-[#6F574D] mt-1">Ngăn {i + 1}</span>
            </div>
          ))}
        </div>
      </div>

      {cakes.length > 0 && <p className="text-[11px] text-ink-muted text-center -mt-2 mb-4"><i className="fa-solid fa-arrows-up-down-left-right mr-1" />Kéo bánh sang ngăn khác để đổi vị trí</p>}

      <div className="rounded-2xl bg-gradient-to-br from-[#981E1E] to-[#681212] border-2 border-gold p-5 text-[#FBF1DC] ring-4 ring-inset ring-gold-bright/20 shadow-lg mb-5">
        <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.16em] text-gold-bright mb-2">
          <span>Thiệp Giấy Dó · Hương Vị Xưa</span>
          <i className="fa-solid fa-fan" />
        </div>
        <div className="font-calligraphy text-2xl leading-snug mb-2 break-words">{message.trim() || "Kính chúc gia đình một mùa đoàn viên an khang, tròn đầy yêu thương!"}</div>
        <div className="text-right text-xs text-gold-bright italic">— {sender.trim() || "Người gửi thương mến"}</div>
      </div>

      <div className="space-y-2 text-xs border-t border-crimson/10 pt-4 mb-5">
        <div className="flex justify-between"><span className="text-ink-muted">Vỏ hộp & thiệp thư pháp</span><span>{formatVnd(BOX_FEE[size])}</span></div>
        <div className="flex justify-between"><span className="text-ink-muted">Các vị bánh đã chọn</span><span>{formatVnd(sum)}</span></div>
        {includeTea && <div className="flex justify-between"><span className="text-ink-muted">Trà Sen Tây Hồ 50g</span><span>{formatVnd(TEA_FEE)}</span></div>}
        <div className="flex justify-between items-center border-t border-crimson/10 pt-3 mt-1">
          <span className="font-bold text-sm text-ink">Tổng giá hộp quà</span>
          <span className="text-2xl font-bold text-crimson">{formatVnd(total)}</span>
        </div>
      </div>

      <div className="space-y-2">
        <button type="submit" disabled={remaining > 0} className="w-full py-3.5 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white text-sm font-semibold disabled:opacity-45 disabled:cursor-not-allowed hover:shadow-lg transition">
          {remaining > 0
            ? <><i className="fa-solid fa-bag-shopping mr-2" />Chọn thêm {remaining} bánh để hoàn tất</>
            : <><i className="fa-solid fa-circle-check mr-2" />Thêm hộp quà vào giỏ ({formatVnd(total)})</>}
        </button>
        <button type="button" onClick={onClear} className="w-full py-2 rounded-full border border-ink/20 text-ink-muted text-xs font-medium hover:border-crimson hover:text-crimson transition">
          <i className="fa-solid fa-rotate-left mr-1" />Xếp lại từ đầu
        </button>
      </div>
    </div>
  );
}
