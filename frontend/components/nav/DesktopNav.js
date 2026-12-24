"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useShop } from "../shared/shop";
import { Pager, usePages } from "../shared/ui";

export default function DesktopNav() {
  const { data } = useShop();
  const path = usePathname();
  const cats = usePages(Object.entries(data.categories), 8);
  const on = (...paths) => paths.includes(path);
  const navCls = (active) => `px-3.5 py-2 rounded-full text-sm font-medium transition ${active ? "bg-crimson-soft text-crimson font-semibold" : "text-ink hover:bg-crimson-soft hover:text-crimson"}`;
  return (
    <nav className="hidden lg:flex items-center gap-1">
      <Link href="/" className={navCls(on("/"))}>Trang chủ</Link>
      <div className="relative group">
        <Link href="/products" className={`${navCls(path.startsWith("/products"))} inline-flex items-center gap-1.5`}>
          Tiệm Bánh <i className="fa-solid fa-chevron-down text-[10px] transition-transform group-hover:rotate-180" />
        </Link>
        <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2 w-64 z-50">
          <div className="bg-cream-card rounded-2xl shadow-xl border border-gold/40 p-2 space-y-0.5">
            <Link href="/products" className="block px-3 py-2 rounded-lg text-sm font-semibold text-crimson hover:bg-crimson-soft transition">
              <i className="fa-solid fa-grip text-gold mr-2" />Tất cả bánh truyền thống
            </Link>
            <hr className="my-1.5 border-crimson/10" />
            {cats.slice.map(([k, label]) => (
              <Link key={k} className="block px-3 py-2 rounded-lg text-sm text-ink hover:bg-crimson-soft hover:text-crimson transition" href={`/products?category=${encodeURIComponent(k)}`}>{label}</Link>
            ))}
            <div className="flex items-center justify-center gap-3 py-1"><Pager {...cats} /></div>
            <hr className="my-1.5 border-crimson/10" />
            <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-ink-muted">Theo Vùng Miền</div>
            {[["bac", "Hương vị Bắc Bộ"], ["trung", "Tinh hoa Trung Bộ"], ["nam", "Đặc sản Nam Bộ"]].map(([k, label]) => (
              <Link key={k} href={`/products?region=${k}`} className="block px-3 py-1.5 rounded-lg text-sm text-ink hover:bg-crimson-soft hover:text-crimson transition">{label}</Link>
            ))}
          </div>
        </div>
      </div>
      <Link href="/gift-box" className={`px-4 py-2 rounded-full text-sm font-medium border border-gold/60 transition ${on("/gift-box") ? "bg-crimson text-white border-crimson" : "bg-gold-pale/60 text-crimson hover:bg-crimson hover:text-white hover:border-crimson"}`}>
        <i className="fa-solid fa-gift mr-1.5" />Tự Chọn Hộp Quà
      </Link>
      <Link href="/about" className={navCls(on("/about"))}>Câu Chuyện</Link>
      <Link href="/blog" className={navCls(path.startsWith("/blog"))}>Chuyện Nghề</Link>
      <Link href="/contact" className={navCls(on("/contact"))}>Liên Hệ</Link>
    </nav>
  );
}
