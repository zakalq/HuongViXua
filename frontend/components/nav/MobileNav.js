"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [["/", "Trang chủ"], ["/products", "Tiệm Bánh (Tất cả)"], ["/gift-box", "Tự Chọn Hộp Quà"], ["/about", "Câu Chuyện"], ["/blog", "Chuyện Nghề"], ["/order-tracking", "Tra cứu đơn hàng"], ["/contact", "Liên Hệ"]];

export default function MobileNav({ onClose }) {
  const path = usePathname();
  return (
    <div className="lg:hidden border-t border-crimson/10 bg-cream-card px-4 py-4 space-y-1.5">
      {LINKS.map(([href, label]) => (
        <Link key={href} href={href} onClick={onClose} className={`block px-4 py-2.5 rounded-xl text-sm font-medium ${href === "/gift-box" ? "font-semibold text-crimson bg-gold-pale/60" : path === href ? "bg-crimson-soft text-crimson font-semibold" : "text-ink"}`}>{label}</Link>
      ))}
    </div>
  );
}
