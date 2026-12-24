"use client";
import Link from "next/link";
import { useState } from "react";
import { useShop } from "../shared/shop";
import { KEYS, write } from "../shared/store";

const POOL = [
  { title: "Quẻ Phúc — Đoàn Viên Ngọt Lành", verse: "“Ánh trăng rằm dịu nhẹ bên hiên — Chén trà sen ấm, bánh mềm trọn duyên.”", productId: "HVX-0002", voucher: "HUONGXUA10", voucherText: "Giảm 10% đơn từ 200.000đ" },
  { title: "Quẻ Lộc — Tài Lộc Hanh Thông", verse: "“Sắc cốm xanh thơm hương lúa mới — Mở hộp quà xưa, vạn sự an khang.”", productId: "HVX-0003", voucher: "QUABIEU50K", voucherText: "Giảm thẳng 50.000đ đơn từ 350.000đ" },
  { title: "Quẻ An — Thảnh Thơi Thưởng Trà", verse: "“Đậu xanh tan mịn đầu môi — Một ngụm trà nóng, lòng thôi bộn bề.”", productId: "HVX-0005", voucher: "FREESHIP", voucherText: "Miễn phí giao hàng đơn từ 150.000đ" },
  { title: "Quẻ Vượng — Đậm Đà Tình Quê", verse: "“Vỏ ngàn lớp quyện sầu riêng chín — Trao nhau vị ngọt, ấm tình phương Nam.”", productId: "HVX-0004", voucher: "TRUNGTHU15", voucherText: "Giảm 15% đơn từ 500.000đ" },
];

export default function FortuneCards() {
  const { data, findProduct, toast } = useShop();
  const [pick, setPick] = useState(null);
  const prod = pick && (findProduct(pick.productId) || data.products[0]);

  function save(code) {
    navigator.clipboard?.writeText(code).catch(() => {});
    write(KEYS.voucher, code);
    toast(`Đã sao chép & lưu sẵn mã ${code} vào giỏ bánh của bạn!`);
  }

  if (!pick || !prod) {
    return (
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {[["PHÚC", "Thẻ Phúc"], ["LỘC", "Thẻ Lộc"], ["AN", "Thẻ An"]].map(([seal, label]) => (
          <button key={seal} type="button" onClick={() => setPick(POOL[Math.floor(Math.random() * POOL.length)])} className="group rounded-2xl border border-gold-bright/65 bg-gradient-to-b from-[#A22020]/90 to-[#5C0E0E]/95 p-4 sm:p-5 flex flex-col items-center justify-center gap-2 shadow-lg ring-4 ring-inset ring-gold-bright/15 transition-all duration-300 hover:-translate-y-2 hover:-rotate-1 hover:border-gold-bright hover:shadow-2xl">
            <span className="w-12 h-12 rounded-full border border-gold-bright bg-gold-bright/15 text-gold-bright font-serif font-bold text-sm flex items-center justify-center tracking-wider">{seal}</span>
            <span className="font-serif text-lg font-bold text-white">{label}</span>
            <span className="text-[11px] text-gold-bright/85">Bấm rút thẻ</span>
          </button>
        ))}
      </div>
    );
  }
  return (
    <div className="animate-pop rounded-2xl bg-[#180A08]/60 backdrop-blur-md border border-gold-bright/45 p-5">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <img src={prod.image} alt={prod.name} className="w-20 h-20 rounded-xl object-cover border-2 border-gold-bright shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap justify-between items-center gap-2 mb-1">
            <span className="px-3 py-0.5 rounded-full bg-gold-bright text-ink text-xs font-bold">{pick.title}</span>
            <button type="button" className="text-xs text-gold-bright hover:underline" onClick={() => setPick(null)}><i className="fa-solid fa-rotate mr-1" />Rút thẻ khác</button>
          </div>
          <div className="font-calligraphy text-xl text-white mb-1">{pick.verse}</div>
          <div className="text-xs text-white/70 mb-2.5">
            Bánh hợp duyên: <Link href={`/products/${encodeURIComponent(prod.slug)}`} className="text-gold-bright font-semibold hover:underline">{prod.name}</Link>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-md border border-dashed border-gold-bright bg-gold-bright/20 text-gold-bright text-xs font-bold tracking-wider">{pick.voucher}</span>
            <span className="text-xs text-white/65">{pick.voucherText}</span>
            <button type="button" className="sm:ml-auto px-3.5 py-1.5 rounded-full bg-gold-bright text-ink text-xs font-bold hover:bg-gold-pale transition" onClick={() => save(pick.voucher)}>
              <i className="fa-solid fa-ticket mr-1" />Lưu mã ngay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
