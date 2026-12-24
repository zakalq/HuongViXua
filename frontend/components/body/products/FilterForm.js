import { useShop } from "../../shared/shop";

const field = "w-full px-3.5 py-2.5 rounded-xl border border-crimson/20 bg-white text-sm focus:outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15";

function Select({ name, label, value, children }) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs font-semibold mb-1.5">{label}</label>
      <select id={name} name={name} defaultValue={value} className={field}>{children}</select>
    </div>
  );
}

export default function FilterForm({ filters, onApply, onReset }) {
  const { data } = useShop();
  const occasions = [...new Set(data.products.flatMap((p) => p.occasion || []))];

  function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    onApply({ ...f, q: f.q.trim(), priceMax: Number(f.priceMax) || 0 });
  }

  return (
    <form onSubmit={submit} className="bg-cream-card border border-crimson/15 rounded-3xl p-6 shadow-sm lg:sticky lg:top-24 space-y-4">
      <div className="flex items-center justify-between">
        <h5 className="font-serif text-2xl font-bold text-crimson">Bộ Lọc Hương Vị</h5>
        <button type="button" onClick={onReset} className="text-xs text-ink-muted hover:text-crimson transition">Đặt lại</button>
      </div>
      <div>
        <label htmlFor="q" className="block text-xs font-semibold mb-1.5">Từ khóa</label>
        <input type="text" id="q" name="q" defaultValue={filters.q} className={field} placeholder="Bánh chưng, cốm, pía..." />
      </div>
      <Select name="category" label="Loại bánh" value={filters.category}>
        <option value="">Tất cả danh mục</option>
        {Object.entries(data.categories).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
      </Select>
      <Select name="region" label="Vùng miền" value={filters.region}>
        <option value="">Tất cả vùng miền</option>
        {Object.entries(data.regions).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
      </Select>
      <Select name="occasion" label="Dịp thưởng thức" value={filters.occasion}>
        <option value="">Mọi dịp lễ</option>
        {occasions.map((o) => <option key={o} value={o}>{o}</option>)}
      </Select>
      <Select name="priceMax" label="Ngân sách tối đa" value={String(filters.priceMax)}>
        <option value="0">Không giới hạn</option>
        {[80000, 120000, 200000, 600000].map((n) => <option key={n} value={n}>Dưới {n.toLocaleString("vi-VN")}đ</option>)}
      </Select>
      <button type="submit" className="w-full py-3 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white text-sm font-semibold hover:shadow-lg transition btn-shimmer">
        <i className="fa-solid fa-filter mr-1.5" />Áp dụng bộ lọc
      </button>
    </form>
  );
}
