import Link from "next/link";

export default function BlogBanner() {
  return (
    <>
      <section className="relative bg-gradient-to-r from-[#430C0C] via-[#7C1818] to-[#341A12] text-cream py-12 border-b-[3px] border-gold heritage-dark-pattern">
              <div className="max-w-7xl mx-auto px-4">
                  <nav className="text-xs text-white/70 mb-2 flex items-center gap-2">
                      <Link href="/" className="hover:text-gold-bright">Trang chủ</Link><span>/</span>
                      <span className="text-gold-bright">Chuyện Nghề</span>
                  </nav>
                  <h1 className="font-serif text-4xl md:text-5xl font-bold mb-1">Chuyện Nghề Bánh & Văn Hóa Ẩm Thực</h1>
                  <p className="text-sm text-white/75">Góc ghi chép những bí quyết làm bánh cổ truyền, nghệ thuật ghép trà và phong tục đẹp của người Việt.</p>
              </div>
          </section>
    </>
  );
}
