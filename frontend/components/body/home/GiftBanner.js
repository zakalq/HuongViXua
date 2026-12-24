import Link from "next/link";

export default function GiftBanner() {
  return (
    <>
      {/* BANNER HỘP QUÀ TỰ CHỌN */}
      <section className="py-10">
          <div className="max-w-7xl mx-auto px-4 reveal">
              <div className="rounded-[28px] bg-gradient-to-br from-[#470C0C] via-crimson to-[#31120C] border border-gold-bright/30 p-7 md:p-12 text-white shadow-2xl">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                      <div className="lg:col-span-7">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-bright mb-2">
                              <i className="fa-solid fa-wand-magic-sparkles"></i>Xưởng Quà Cá Nhân Hóa{" "}
                          </span>
                          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Tự Tay Thiết Kế Hộp Quà Biếu Di Sản</h2>
                          <p className="text-sm text-white/75 leading-relaxed mb-5">Lựa chọn vỏ hộp Sơn Mài Đỏ Son hay Mây Tre Đan Phú Vinh, tự do ghép 4 hoặc 6 vị bánh bạn yêu thích, thêm hũ Trà Sen Tây Hồ và soạn <strong className="text-gold-bright">lời chúc trên thiệp thư pháp</strong> xem trước trực tiếp!</p>
                          <div className="flex flex-wrap gap-4 text-xs text-white/85 mb-7">
                              <span><i className="fa-solid fa-circle-check text-gold-bright mr-1"></i>Tùy chọn 4 hoặc 6 ngăn bánh</span>
                              <span><i className="fa-solid fa-circle-check text-gold-bright mr-1"></i>Xem trước thiệp thư pháp</span>
                              <span><i className="fa-solid fa-circle-check text-gold-bright mr-1"></i>Ưu đãi mã QUABIEU50K</span>
                          </div>
                          <Link href="/gift-box" className="inline-flex items-center px-7 py-3.5 rounded-full bg-gradient-to-r from-gold-bright to-gold text-ink font-semibold text-sm hover:shadow-gold transition btn-shimmer">
                              <i className="fa-solid fa-gift mr-2"></i>Bắt đầu thiết kế hộp quà{" "}
                          </Link>
                      </div>
                      <div className="lg:col-span-5">
                          <img src="/assets/images/hop-qua.jpg" alt="Hộp quà bánh truyền thống sơn mài" className="w-full rounded-2xl shadow-xl border border-gold-bright/30" />
                      </div>
                  </div>
              </div>
          </div>
      </section>
    </>
  );
}
