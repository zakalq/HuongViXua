"use client";
import Link from "next/link";
import { useShop } from "../shared/shop";
import { formatVnd } from "../../lib/format";

export default function TopBar() {
  const { data } = useShop();
  return (
    <div className="bg-gradient-to-r from-crimson-deep via-crimson to-crimson-deep text-cream text-xs py-2 border-b border-gold-bright/25">
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center md:justify-between gap-2">
        <span>
          <i className="fa-solid fa-sparkles text-gold-bright mr-1" />
          Miễn phí giao hàng toàn quốc từ <strong>{formatVnd(data.site.freeShippingThreshold)}</strong> · Mã{" "}
          <strong className="px-2 py-0.5 rounded border border-dashed border-gold-bright bg-gold-bright/20 text-gold-bright tracking-wider">HUONGXUA10</strong> giảm ngay 10%
        </span>
        <div className="hidden md:flex items-center gap-3 text-cream/90">
          <Link href="/order-tracking" className="hover:text-gold-bright transition"><i className="fa-solid fa-truck-fast mr-1" />Tra cứu đơn hàng</Link>
          <span className="opacity-40">|</span>
          <a href="tel:0904868986" className="hover:text-gold-bright transition"><i className="fa-solid fa-phone mr-1" />{data.site.phone}</a>
        </div>
      </div>
    </div>
  );
}
