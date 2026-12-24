"use client";
import Link from "next/link";
import { useState } from "react";
import { useShop } from "../../shared/shop";
import { formatVnd } from "../../../lib/format";

const MOODS = [
  ["tea", "fa-solid fa-sun", "Thưởng trà chiều an yên", "Nhẹ nhàng, tan mịn cùng chén trà xanh thanh khiết"],
  ["vip", "fa-regular fa-gem", "Biếu tặng đối tác & người quý", "Hộp sơn mài sang trọng kèm Trà Sen Tây Hồ"],
  ["family", "fa-solid fa-house-chimney-window", "Quây quần đoàn viên gia đình", "Đậm đà hương vị Tết & mùa trăng rằm sum vầy"],
  ["wedding", "fa-solid fa-heart", "Lễ cưới hỏi & ngày chung đôi", "Cặp đôi bánh cốm xanh & phu thê son sắt"],
];
const PAIRINGS = {
  tea: { productId: "HVX-0005", tea: "Trà Tân Cương Thái Nguyên", temp: "80°C · Hãm 45 giây", headline: "Một viên đậu xanh tan mịn, một ngụm trà xanh hậu ngọt", story: "Vị bùi béo tinh khiết của bột đậu xanh Hải Dương gặp hương cốm non và vị chát dịu của trà Tân Cương tạo nên buổi trà chiều thư thái chuẩn Bắc Bộ." },
  vip: { productId: "HVX-0011", tea: "Trà Sen Ướp Gạo Tây Hồ (Đã kèm)", temp: "85°C · Hãm 60 giây", headline: "Tuyệt tác Sơn Mài Đỏ Son — Quà biếu xứng tầm tri ân", story: "Hội tụ 4 vị bánh trứ danh 3 miền cùng hũ đồng Trà Sen Tây Hồ và thiệp giấy dó thư pháp, hoàn hảo để gửi tặng đối tác và bậc trưởng bối." },
  family: { productId: "HVX-0001", tea: "Trà Shan Tuyết Cổ Thụ Hà Giang", temp: "90°C · Hãm 50 giây", headline: "Hương lá dong bếp củi 12 tiếng ấm áp gian nhà đoàn viên", story: "Nếp cái hoa vàng rền dẻo quyện nhân đậu xanh và ba chỉ tiêu Bắc, thưởng thức cùng chén trà cổ thụ ấm nồng giúp cả nhà thêm trọn vẹn." },
  wedding: { productId: "HVX-0006", tea: "Trà Hoa Cúc Đường Phèn", temp: "85°C · Hãm 2 phút", headline: "Bánh Phu Thê Đình Bảng — Lời chúc trăm năm son sắt", story: "Lớp vỏ trong veo ánh vàng dành dành ôm trọn nhân đậu xanh hạt sen, buộc dây lạt đỏ hồng như ước hẹn thủy chung của đôi uyên ương." },
};

export default function TeaPairing() {
  const { findProduct, addToCart } = useShop();
  const [mood, setMood] = useState("tea");
  const pair = PAIRINGS[mood];
  const p = findProduct(pair.productId);
  return (
    <>
          {/* GỢI Ý GHÉP TRÀ & BÁNH THEO DỊP */}
          <section className="py-16">
              <div className="max-w-7xl mx-auto px-4 reveal">
                  <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#163026] via-lotus to-[#162B22] border border-gold-bright/30 p-6 md:p-12 text-cream shadow-2xl heritage-dark-pattern">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                          <div className="lg:col-span-5">
                              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-bright mb-2">
                                  <i className="fa-solid fa-mug-hot"></i>Nghệ Thuật Trà Đạo Việt{" "}
                              </span>
                              <h2 className="font-serif text-4xl font-bold text-white mb-2">Gợi Ý Ghép Trà & Bánh Chuẩn Vị</h2>
                              <p className="text-xs text-white/65 mb-6">Chọn khoảnh khắc bạn muốn tận hưởng — Hương Vị Xưa sẽ gợi ý ngay cặp đôi bánh & trà hòa quyện nhất:</p>

                              <div className="space-y-2.5">
              {MOODS.map(([key, icon, title, note]) => (
                <button key={key} type="button" onClick={() => setMood(key)} aria-pressed={mood === key} className={`w-full text-left px-4 py-3 rounded-2xl border transition ${mood === key ? "bg-gradient-to-r from-gold-bright to-gold text-ink border-transparent shadow-gold" : "border-gold-bright/30 bg-white/5 text-cream hover:bg-gold-bright/15"}`}>
                  <div className="font-semibold text-sm"><i className={`${icon} mr-2`} />{title}</div>
                  <div className={mood === key ? "text-xs opacity-75" : "text-xs text-white/60"}>{note}</div>
                </button>
              ))}
            </div>
      </div>

                          <div className="lg:col-span-7">
                              <div className="rounded-3xl bg-[#FFFBF4]/10 backdrop-blur-md border border-gold-bright/35 p-6">
              {p && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-5">
                    <img src={p.image} alt={p.name} className="w-full aspect-square object-cover rounded-2xl border border-gold-bright/35 shadow-lg" />
                  </div>
                  <div className="md:col-span-7">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full bg-gold-bright text-ink text-xs font-bold"><i className="fa-solid fa-mug-hot mr-1" />{pair.tea}</span>
                      <span className="px-3 py-1 rounded-full bg-white/10 text-gold-bright text-xs"><i className="fa-solid fa-temperature-half mr-1" />{pair.temp}</span>
                    </div>
                    <h3 className="font-serif text-3xl font-bold text-white mb-2">{p.name}</h3>
                    <p className="text-gold-bright italic text-xs mb-2">“{pair.headline}”</p>
                    <p className="text-xs text-white/70 leading-relaxed mb-5">{pair.story}</p>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">
                      <div>
                        <div className="text-2xl font-bold text-gold-bright leading-none">{formatVnd(p.price)}</div>
                        <div className="text-xs text-white/60 mt-0.5">{p.weight}</div>
                      </div>
                      <div className="flex gap-2">
                        <Link href={`/products/${encodeURIComponent(p.slug)}`} className="px-4 py-2 rounded-full border border-white/50 text-white text-xs font-medium hover:bg-white hover:text-ink transition">Chi tiết</Link>
                        <button type="button" className="px-4 py-2 rounded-full bg-gradient-to-r from-gold-bright to-gold text-ink text-xs font-bold" onClick={() => addToCart(p.id)}><i className="fa-solid fa-bag-shopping mr-1" />Thêm giỏ</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
    </>
  );
}
