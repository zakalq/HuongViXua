import Link from "next/link";

export default function Regions() {
  return (
    <>
      {/* HÀNH TRÌNH BÁNH VIỆT 3 MIỀN */}
      <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 reveal">
                  <div>
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson">Bản Đồ Ẩm Thực</span>
                      <h2 className="font-serif text-4xl md:text-5xl font-bold text-crimson mt-1">Hành Trình Bánh Việt 3 Miền</h2>
                  </div>
                  <p className="text-sm text-ink-muted max-w-md">Mỗi vùng đất gửi gắm thổ nhưỡng và nếp sống vào thức bánh riêng. Chọn một miền để bắt đầu hành trình vị giác.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Link href="/products?region=bac" className="reveal group relative rounded-3xl overflow-hidden min-h-[340px] flex items-end border border-gold/30 shadow-heritage">
                      <img src="/assets/images/banh-com.jpg" alt="Bánh Bắc Bộ" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1C0B08]/95 via-[#1C0B08]/35 to-transparent"></div>
                      <div className="relative z-10 p-6 transition-transform duration-300 group-hover:-translate-y-1">
                          <span className="inline-block px-3 py-1 rounded-full bg-gold-bright text-ink text-xs font-bold mb-2">Thanh tao · Tinh tế</span>
                          <h3 className="font-serif text-3xl font-bold text-white mb-1">Hương Vị Bắc Bộ</h3>
                          <p className="text-xs text-white/70 mb-3">Bánh Chưng, Bánh Cốm Làng Vòng, Bánh Đậu Xanh Hải Dương, Bánh Phu Thê Đình Bảng.</p>
                          <span className="text-xs font-semibold text-gold-bright">Khám phá ngay <i className="fa-solid fa-arrow-right ml-1"></i></span>
                      </div>
                  </Link>
                  <Link href="/products?region=trung" className="reveal group relative rounded-3xl overflow-hidden min-h-[340px] flex items-end border border-gold/30 shadow-heritage">
                      <img src="/assets/images/banh-dau-xanh.jpg" alt="Bánh Trung Bộ" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1C0B08]/95 via-[#1C0B08]/35 to-transparent"></div>
                      <div className="relative z-10 p-6 transition-transform duration-300 group-hover:-translate-y-1">
                          <span className="inline-block px-3 py-1 rounded-full bg-gold-bright text-ink text-xs font-bold mb-2">Cung đình · Đằm thắm</span>
                          <h3 className="font-serif text-3xl font-bold text-white mb-1">Tinh Hoa Trung Bộ</h3>
                          <p className="text-xs text-white/70 mb-3">Bánh In Hạt Sen Cố Đô Huế, Bánh Ít Lá Gai Bình Định cùng hộp tre đan thủ công.</p>
                          <span className="text-xs font-semibold text-gold-bright">Khám phá ngay <i className="fa-solid fa-arrow-right ml-1"></i></span>
                      </div>
                  </Link>
                  <Link href="/products?region=nam" className="reveal group relative rounded-3xl overflow-hidden min-h-[340px] flex items-end border border-gold/30 shadow-heritage">
                      <img src="/assets/images/banh-tet.jpg" alt="Bánh Nam Bộ" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1C0B08]/95 via-[#1C0B08]/35 to-transparent"></div>
                      <div className="relative z-10 p-6 transition-transform duration-300 group-hover:-translate-y-1">
                          <span className="inline-block px-3 py-1 rounded-full bg-gold-bright text-ink text-xs font-bold mb-2">Phóng khoáng · Đậm đà</span>
                          <h3 className="font-serif text-3xl font-bold text-white mb-1">Đặc Sản Nam Bộ</h3>
                          <p className="text-xs text-white/70 mb-3">Bánh Tét Lá Cẩm Cần Thơ béo cốt dừa, Bánh Pía Sầu Riêng trứng muối Sóc Trăng.</p>
                          <span className="text-xs font-semibold text-gold-bright">Khám phá ngay <i className="fa-solid fa-arrow-right ml-1"></i></span>
                      </div>
                  </Link>
              </div>
          </div>
      </section>
    </>
  );
}
