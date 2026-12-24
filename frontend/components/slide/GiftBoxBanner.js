import Link from "next/link";

export default function GiftBoxBanner() {
  return (
    <>
      <section className="relative bg-gradient-to-r from-[#430C0C] via-[#7C1818] to-[#341A12] text-cream py-12 border-b-[3px] border-gold heritage-dark-pattern">
          <div className="max-w-7xl mx-auto px-4">
              <nav className="text-xs text-white/70 mb-2 flex items-center gap-2">
                  <Link href="/" className="hover:text-gold-bright">Trang chủ</Link><span>/</span>
                  <span className="text-gold-bright">Tự Chọn Hộp Quà</span>
              </nav>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-bright mb-1">
                  <i className="fa-solid fa-sparkles"></i>Xưởng Quà Cá Nhân Hóa{" "}
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-2">Tự Tay Thiết Kế Hộp Quà Biếu Di Sản</h1>
              <p className="text-sm text-white/75 max-w-2xl">Chọn dáng hộp thủ công, phối 4 hoặc 6 thức bánh bạn tâm đắc và soạn lời chúc viết tay trên thiệp giấy dó — gửi trọn tấm chân tình đến người thương và đối tác.</p>
          </div>
      </section>
    </>
  );
}
