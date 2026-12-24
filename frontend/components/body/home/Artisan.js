import Link from "next/link";

export default function Artisan() {
  return (
    <>
      {/* CÂU CHUYỆN NGHỆ NHÂN */}
      <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="relative reveal">
                      <img src="/assets/images/nghe-nhan.jpg" alt="Nghệ nhân làm bánh truyền thống" className="w-full rounded-3xl shadow-xl" />
                      <div className="bg-cream-card border border-gold/40 rounded-2xl p-4 shadow-xl sm:absolute sm:bottom-5 sm:left-5 sm:max-w-xs mt-4 sm:mt-0">
                          <div className="font-calligraphy text-2xl text-crimson leading-snug">“Làm bánh bằng cả tấm lòng, khách sẽ nhớ mãi hương vị quê nhà.”</div>
                          <div className="text-xs text-ink-muted mt-1">— Nghệ nhân Nguyễn Văn Minh, sáng lập 1986</div>
                      </div>
                  </div>
                  <div className="reveal">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson">Bếp Bánh Gia Truyền</span>
                      <h2 className="font-serif text-4xl md:text-5xl font-bold text-crimson mt-1 mb-4">40 Năm Giữ Lửa Cho Nếp Bánh Việt</h2>
                      <p className="text-sm text-ink-muted leading-relaxed mb-3">Khởi đầu từ gian bếp nhỏ trên phố Hàng Điếu năm 1986, Hương Vị Xưa chọn đi con đường chậm rãi: không chạy theo sản xuất công nghiệp, không dùng chất bảo quản hay hương liệu tổng hợp.</p>
                      <p className="text-sm text-ink-muted leading-relaxed mb-6">Mỗi mẻ nước đường bánh nướng được ủ đủ 365 ngày; mỗi chiếc bánh chưng vẫn gói tay bằng lá dong rừng và đỏ lửa suốt 12 giờ. Chính sự kiên nhẫn ấy tạo nên hương vị mộc mạc mà không dây chuyền nào sao chép được.</p>
                      <div className="grid grid-cols-2 gap-4 mb-7">
                          <div className="p-4 rounded-2xl bg-cream-soft border border-crimson/10">
                              <div className="font-serif text-3xl font-bold text-crimson">3 Thế Hệ</div>
                              <div className="text-xs text-ink-muted">Nghệ nhân kế thừa trực tiếp</div>
                          </div>
                          <div className="p-4 rounded-2xl bg-cream-soft border border-crimson/10">
                              <div className="font-serif text-3xl font-bold text-crimson">50.000+</div>
                              <div className="text-xs text-ink-muted">Hộp quà trao tay mỗi năm</div>
                          </div>
                      </div>
                      <Link href="/about" className="inline-flex items-center px-6 py-3 rounded-full border border-crimson text-crimson text-sm font-semibold hover:bg-crimson hover:text-white transition">
                          {" "}Đọc trọn câu chuyện của chúng tôi <i className="fa-solid fa-arrow-right ml-2"></i>
                      </Link>
                  </div>
              </div>
          </div>
      </section>
    </>
  );
}
