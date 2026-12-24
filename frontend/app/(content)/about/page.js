import Link from "next/link";
export const metadata = { title: "Câu Chuyện Thương Hiệu — Hương Vị Xưa" };

export default function About() {
  return (
    <>
      <main>
          <section className="relative bg-gradient-to-r from-[#430C0C] via-[#7C1818] to-[#341A12] text-cream py-12 border-b-[3px] border-gold heritage-dark-pattern">
              <div className="max-w-7xl mx-auto px-4">
                  <nav className="text-xs text-white/70 mb-2 flex items-center gap-2">
                      <Link href="/" className="hover:text-gold-bright">Trang chủ</Link><span>/</span>
                      <span className="text-gold-bright">Câu chuyện</span>
                  </nav>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-bright">Di Sản Gia Truyền Từ 1986</span>
                  <h1 className="font-serif text-4xl md:text-5xl font-bold mt-1 mb-2">Bốn Mươi Năm Giữ Trọn Nếp Bánh Việt</h1>
                  <p className="text-sm text-white/75 max-w-2xl">Chúng tôi tin rằng mỗi chiếc bánh truyền thống không chỉ để thưởng thức, mà còn là sợi dây nối liền các thế hệ qua ký ức và tình thân.</p>
              </div>
          </section>

          <section className="py-16">
              <div className="max-w-7xl mx-auto px-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                      <div className="reveal">
                          <img src="/assets/images/nghe-nhan.jpg" alt="Nghệ nhân Hương Vị Xưa" className="w-full rounded-3xl shadow-xl" />
                      </div>
                      <div className="reveal">
                          <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson">Khởi Nguồn Phố Cổ</span>
                          <h2 className="font-serif text-4xl font-bold text-crimson mt-1 mb-4">Từ Gian Bếp Nhỏ Số 38 Hàng Điếu</h2>
                          <p className="text-sm text-ink-muted leading-relaxed mb-3">Mùa thu năm 1986, cụ Nguyễn Văn Minh mở lò bánh nhỏ bên góc phố Hàng Điếu với vài chiếc khuôn gỗ thị tự đẽo và nồi chảo đồng sên sen. Ban đầu, tiệm chỉ làm bánh nướng, bánh dẻo mùa Trung Thu và bánh chưng mỗi dịp giáp Tết cho bà con quanh phố.</p>
                          <p className="text-sm text-ink-muted leading-relaxed mb-6">Qua ba thế hệ tiếp nối, Hương Vị Xưa đã đi dọc đất nước để học hỏi và kết nối cùng các nghệ nhân làng nghề: từ cốm non Mễ Trì, bánh đậu xanh Hải Dương, bánh in hạt sen Cố Đô Huế cho đến bánh Pía Sóc Trăng và bánh Tét lá cẩm Cần Thơ.</p>
                          <div className="p-5 rounded-2xl bg-cream-soft border-l-4 border-crimson">
                              <div className="font-calligraphy text-2xl text-crimson mb-1">“Bánh cổ truyền không cần vội — đủ lửa, đủ tình, hương sẽ tự bền lâu.”</div>
                              <div className="text-xs text-ink-muted">— Tôn chỉ bếp bánh Hương Vị Xưa</div>
                          </div>
                      </div>
                  </div>

                  <div className="text-center mb-10 reveal">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson">Chuẩn Mực Chế Tác</span>
                      <h2 className="font-serif text-4xl md:text-5xl font-bold text-crimson mt-1">Quy Trình Thủ Công 4 Khâu Khắt Khe</h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                      <div className="reveal bg-cream-card border border-crimson/15 rounded-2xl p-6 shadow-sm"><div className="font-serif text-5xl font-bold text-gold mb-2">01</div><h5 className="font-serif text-2xl font-bold text-crimson mb-2">Tuyển chọn thổ sản</h5><p className="text-xs text-ink-muted leading-relaxed">Nếp cái hoa vàng, hạt sen tươi, lá dong rừng và đường phèn thu mua trực tiếp từ vùng nguyên liệu chuẩn vụ.</p></div>
                      <div className="reveal bg-cream-card border border-crimson/15 rounded-2xl p-6 shadow-sm"><div className="font-serif text-5xl font-bold text-gold mb-2">02</div><h5 className="font-serif text-2xl font-bold text-crimson mb-2">Chế biến chậm bằng tay</h5><p className="text-xs text-ink-muted leading-relaxed">Sên nhân trên chảo đồng, ủ nước đường 12 tháng, gói bánh chưng không khuôn giúp giữ kết cấu dẻo mịn tự nhiên.</p></div>
                      <div className="reveal bg-cream-card border border-crimson/15 rounded-2xl p-6 shadow-sm"><div className="font-serif text-5xl font-bold text-gold mb-2">03</div><h5 className="font-serif text-2xl font-bold text-crimson mb-2">Nướng & luộc đúng lửa</h5><p className="text-xs text-ink-muted leading-relaxed">Kiểm soát nhiệt độ lò nướng và bếp củi nhãn chuẩn xác để vỏ bánh vàng ươm, nhân chín sâu không bị khô.</p></div>
                      <div className="reveal bg-cream-card border border-crimson/15 rounded-2xl p-6 shadow-sm"><div className="font-serif text-5xl font-bold text-gold mb-2">04</div><h5 className="font-serif text-2xl font-bold text-crimson mb-2">Đóng gói quà biếu xanh</h5><p className="text-xs text-ink-muted leading-relaxed">Bao bì giấy dó, hộp mây tre đan và sơn mài tái sử dụng, hút ẩm an toàn không cần chất bảo quản.</p></div>
                  </div>

                  <div className="reveal rounded-3xl bg-cream-soft border border-crimson/15 p-6 md:p-10">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                          <div className="lg:col-span-4">
                              <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson">Dấu Ấn Thời Gian</span>
                              <h3 className="font-serif text-4xl font-bold text-crimson mt-1 mb-2">Hành Trình 4 Thập Kỷ</h3>
                              <p className="text-xs text-ink-muted">Mỗi chặng đường là một bước giữ gìn và làm mới trải nghiệm thưởng thức bánh cổ truyền Việt Nam.</p>
                          </div>
                          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="bg-white rounded-2xl p-5 border border-crimson/10"><span className="inline-block px-2.5 py-0.5 rounded-full bg-crimson text-white text-xs font-bold mb-2">1986</span><h6 className="font-bold text-sm mb-1">Thành lập lò bánh đầu tiên</h6><p className="text-xs text-ink-muted">Ra mắt những mẻ bánh nướng mật đường ủ năm và bánh chưng bếp củi tại phố Hàng Điếu.</p></div>
                              <div className="bg-white rounded-2xl p-5 border border-crimson/10"><span className="inline-block px-2.5 py-0.5 rounded-full bg-crimson text-white text-xs font-bold mb-2">2004</span><h6 className="font-bold text-sm mb-1">Kết nối đặc sản 3 miền</h6><p className="text-xs text-ink-muted">Mở rộng hợp tác với nghệ nhân Đình Bảng, Huế, Bình Định và Sóc Trăng.</p></div>
                              <div className="bg-white rounded-2xl p-5 border border-crimson/10"><span className="inline-block px-2.5 py-0.5 rounded-full bg-crimson text-white text-xs font-bold mb-2">2018</span><h6 className="font-bold text-sm mb-1">Bộ sưu tập Quà Biếu Sơn Mài</h6><p className="text-xs text-ink-muted">Kết hợp nghề bánh cùng làng nghề sơn mài & mây tre đan Phú Vinh cho dòng quà biếu cao cấp.</p></div>
                              <div className="bg-white rounded-2xl p-5 border border-crimson/10"><span className="inline-block px-2.5 py-0.5 rounded-full bg-crimson text-white text-xs font-bold mb-2">2026</span><h6 className="font-bold text-sm mb-1">Trải nghiệm Tự Chọn Hộp Quà</h6><p className="text-xs text-ink-muted">Cho phép thực khách khắp Việt Nam tự phối vị bánh và cá nhân hóa thiệp thư pháp ngay trên web.</p></div>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
      </main>
    </>
  );
}
