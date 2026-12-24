"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import FortuneCards from "./FortuneCards";
import { useShop } from "../shared/shop";
import { Pager, usePages } from "../shared/ui";

export default function Footer() {
  const { data } = useShop();
  const cats = usePages(Object.entries(data.categories), 8);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 380);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="bg-gradient-to-b from-[#24140F] to-[#150B08] text-cream/90 border-t-4 border-gold mt-16 pt-14 pb-8">
                          <div className="max-w-7xl mx-auto px-4">
                              {/* Hái Lộc Mùa Bánh (thay khung email cũ) */}
                              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4B0D0D] via-crimson to-[#39100B] border border-gold-bright/35 p-6 md:p-10 mb-14 shadow-2xl heritage-dark-pattern">
                                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
                                      <div className="lg:col-span-5">
                                          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-bright mb-2">
                                              <i className="fa-solid fa-sparkles"></i>Lộc Bánh Hương Xưa{" "}
                                          </span>
                                          <h3 className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight mb-2">Hôm nay thưởng vị gì? Rút một thẻ lộc ngay!</h3>
                                          <p className="text-white/70 text-sm">Chọn 1 trong 3 thẻ lộc sơn mài để nhận gợi ý món bánh hợp duyên hôm nay kèm <strong className="text-gold-bright">mã ưu đãi bí mật</strong> dùng ngay cho giỏ bánh.</p>
                                      </div>
                                      <div className="lg:col-span-7">
                                          <FortuneCards />
                                      </div>
                                  </div>
                              </div>

                              {/* 4 cột thông tin */}
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
                                  <div className="lg:col-span-4">
                                      <div className="flex items-center gap-3 mb-4">
                                          <span className="w-11 h-11 rounded-xl border-2 border-gold bg-crimson/50 flex items-center justify-center text-center font-serif font-bold text-[10px] leading-tight text-gold-bright">HƯƠNG<br />XƯA</span>
                                          <div>
                                              <div className="font-serif text-2xl font-bold text-white leading-none">{data.site.name}</div>
                                              <div className="text-[10px] uppercase tracking-[0.16em] text-gold-bright mt-1">Bánh Cổ Truyền Thủ Công Từ 1986</div>
                                          </div>
                                      </div>
                                      <p className="text-white/60 text-sm leading-relaxed">Gìn giữ công thức gia truyền suốt 40 năm qua từng chiếc bánh chưng bếp củi, bánh nướng mật đường ủ năm, bánh cốm làng Vòng và thức quà ba miền. 100% nguyên liệu tự nhiên.</p>
                                      <div className="flex gap-2.5 mt-4">
                                          <a href="#" className="w-10 h-10 rounded-full bg-white/10 border border-gold-bright/20 flex items-center justify-center text-white hover:bg-gold-bright hover:text-ink transition" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
                                          <a href="#" className="w-10 h-10 rounded-full bg-white/10 border border-gold-bright/20 flex items-center justify-center text-white hover:bg-gold-bright hover:text-ink transition" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
                                          <a href="#" className="w-10 h-10 rounded-full bg-white/10 border border-gold-bright/20 flex items-center justify-center text-white hover:bg-gold-bright hover:text-ink transition" aria-label="TikTok"><i className="fa-brands fa-tiktok"></i></a>
                                          <a href="#" className="w-10 h-10 rounded-full bg-white/10 border border-gold-bright/20 flex items-center justify-center text-white hover:bg-gold-bright hover:text-ink transition" aria-label="YouTube"><i className="fa-brands fa-youtube"></i></a>
                                      </div>
                                  </div>

                                  <div className="lg:col-span-2">
                                      <h6 className="text-gold-bright text-xs font-bold uppercase tracking-[0.14em] mb-4">Danh Mục Bánh</h6>
                                      <ul className="space-y-2 text-sm text-white/70">
                                          {cats.slice.map(([k, label]) => (
                  <li key={k}><Link href={`/products?category=${encodeURIComponent(k)}`} className="hover:text-gold-bright hover:pl-1 transition-all">{label}</Link></li>
                ))}
                <li className="flex items-center gap-2 pt-1 text-xs"><Pager {...cats} dark /></li>
                                          <li><Link href="/gift-box" className="text-gold-bright font-medium hover:underline"><i className="fa-solid fa-sparkles mr-1"></i>Tự chọn hộp quà</Link></li>
                                      </ul>
                                  </div>

                                  <div className="lg:col-span-3">
                                      <h6 className="text-gold-bright text-xs font-bold uppercase tracking-[0.14em] mb-4">Hỗ Trợ Khách Hàng</h6>
                                      <ul className="space-y-2 text-sm text-white/70">
                                          <li><Link href="/order-tracking" className="hover:text-gold-bright hover:pl-1 transition-all">Tra cứu đơn hàng</Link></li>
                                          <li><Link href="/about" className="hover:text-gold-bright hover:pl-1 transition-all">Câu chuyện nghệ nhân & Quy trình</Link></li>
                                          <li><Link href="/blog" className="hover:text-gold-bright hover:pl-1 transition-all">Chuyện nghề bánh & Văn hóa trà</Link></li>
                                          <li><Link href="/contact" className="hover:text-gold-bright hover:pl-1 transition-all">Đặt tráp cưới & Quà doanh nghiệp</Link></li>
                                          <li><Link href="/cart" className="hover:text-gold-bright hover:pl-1 transition-all">Giỏ hàng & Mã ưu đãi</Link></li>
                                      </ul>
                                  </div>

                                  <div className="lg:col-span-3">
                                      <h6 className="text-gold-bright text-xs font-bold uppercase tracking-[0.14em] mb-4">Liên Hệ Tiệm Bánh</h6>
                                      <ul className="space-y-2.5 text-sm text-white/70">
                                          <li><i className="fa-solid fa-location-dot text-gold-bright mr-2"></i>{data.site.address}</li>
                                          <li><i className="fa-solid fa-phone text-gold-bright mr-2"></i>Hotline: <a href="tel:0904868986" className="text-white hover:text-gold-bright">{data.site.phone}</a></li>
                                          <li><i className="fa-solid fa-envelope text-gold-bright mr-2"></i>{data.site.email}</li>
                                          <li><i className="fa-regular fa-clock text-gold-bright mr-2"></i>Mở cửa: 07:30 – 21:00 (T2 – CN)</li>
                                      </ul>
                                      <div className="mt-4 p-2.5 rounded-xl bg-white/10 text-xs text-white/75">
                                          <i className="fa-solid fa-circle-check text-gold-bright mr-1.5"></i>Chứng nhận VSATTP · Đóng gói chuẩn quà biếu
                                      </div>
                                  </div>
                              </div>

                              <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-white/50">
                                  <div>© {new Date().getFullYear()} <strong className="text-white/80">{data.site.name}</strong>. Gìn giữ tinh hoa bánh truyền thống Việt Nam.</div>
                                  <div>Xây dựng bằng Next.js · React · Tailwind CSS</div>
                              </div>
                          </div>
                      </footer>
      <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`fixed right-5 bottom-6 z-40 w-11 h-11 rounded-full bg-gradient-to-br from-crimson to-crimson-dark text-white border-2 border-gold-bright shadow-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-1 ${showTop ? "" : "opacity-0 pointer-events-none translate-y-3"}`} aria-label="Lên đầu trang">
        <i className="fa-solid fa-arrow-up" />
      </button>
    </>
  );
}
