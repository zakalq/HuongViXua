import { BOX_STYLES, GLASS_COLORS, giftBoxImage } from "./glass";

const SIZES = [[4, "Hộp Tứ Quý (4 bánh)", "+85.000đ", "Gọn gàng, tinh tế · Kèm túi giấy & thiệp"], [6, "Hộp Lục Bảo (6 bánh)", "+110.000đ", "Đầy đặn, sang trọng · Biếu gia đình & VIP"]];
const pick = (on) => `cursor-pointer border-2 transition ${on ? "border-crimson bg-crimson-soft" : "border-crimson/15 bg-white hover:border-crimson"}`;

export default function BoxOptions({ size, setSize, style, setStyle, glassColor, setGlassColor }) {
  return (
    <div className="bg-cream-card border border-crimson/15 rounded-3xl p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <span className="px-3 py-1 rounded-full bg-crimson text-white text-xs font-bold">Bước 1</span>
        <h3 className="font-serif text-3xl font-bold text-crimson">Chọn Kiểu Hộp Thủ Công</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        {SIZES.map(([n, name, fee, note]) => (
          <label key={n} className={`p-4 rounded-2xl ${pick(size === n)}`}>
            <input type="radio" name="box_type" className="sr-only" checked={size === n} onChange={() => setSize(n)} />
            <div className="flex justify-between items-center font-bold text-sm"><span>{name}</span><span className="text-crimson">{fee}</span></div>
            <div className="text-xs text-ink-muted mt-1">{note}</div>
          </label>
        ))}
      </div>
      <div className="text-xs font-semibold mb-2">Chất liệu vỏ hộp</div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {BOX_STYLES.map(({ id, name, note }) => (
          <label key={id} className={`p-2.5 rounded-xl flex flex-col gap-2 ${pick(style === name)}`}>
            <input type="radio" name="box_style" className="sr-only" checked={style === name} onChange={() => setStyle(name)} />
            <div className="aspect-square w-full rounded-lg overflow-hidden bg-cream-soft border border-crimson/10">
              <img src={giftBoxImage(id, glassColor)} alt={`${name} kính mờ`} className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-semibold text-xs">{name}</div>
              <div className="text-[11px] text-ink-muted">{note}</div>
            </div>
          </label>
        ))}
      </div>
      <div className="text-xs font-semibold mt-5 mb-2">Màu kính mờ</div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {GLASS_COLORS.map((color) => (
          <label key={color.id} className={`flex items-center gap-2.5 p-2.5 rounded-xl ${pick(glassColor === color.id)}`}>
            <input type="radio" name="glass_color" value={color.id} className="sr-only" checked={glassColor === color.id} onChange={() => setGlassColor(color.id)} />
            <span aria-hidden="true" className="w-7 h-7 rounded-full border border-white/80 shadow-sm shrink-0" style={{ background: `linear-gradient(135deg, rgba(255,255,255,.82), ${color.swatch} 54%, rgba(45,35,35,.28))` }} />
            <span className="text-xs font-semibold">{color.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
