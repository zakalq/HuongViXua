import Link from "next/link";

export default function ContactBanner() {
  return (
    <>
      <section className="relative bg-gradient-to-r from-[#430C0C] via-[#7C1818] to-[#341A12] text-cream py-12 border-b-[3px] border-gold heritage-dark-pattern">
          <div className="max-w-7xl mx-auto px-4">
              <nav className="text-xs text-white/70 mb-2 flex items-center gap-2">
                  <Link href="/" className="hover:text-gold-bright">Trang chủ</Link><span>/</span>
                  <span className="text-gold-bright">Liên hệ</span>
              </nav>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-1">Liên Hệ Tiệm Bánh & Đặt Số Lượng Lớn</h1>
              <p className="text-sm text-white/75">Tư vấn tráp cưới hỏi, quà biếu doanh nghiệp in logo và đơn hàng theo yêu cầu riêng.</p>
          </div>
      </section>
    </>
  );
}
