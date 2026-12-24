import Link from "next/link";
export default function ProductsBanner({ heading }) {
  return (
    <section className="relative bg-gradient-to-r from-[#430C0C] via-[#7C1818] to-[#341A12] text-cream py-12 border-b-[3px] border-gold heritage-dark-pattern">
        <div className="max-w-7xl mx-auto px-4">
            <nav className="text-xs text-white/70 mb-2 flex items-center gap-2">
                <Link href="/" className="hover:text-gold-bright">Trang chủ</Link>
                <span>/</span>
                <span className="text-gold-bright">Tiệm Bánh</span>
            </nav>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="font-serif text-4xl md:text-5xl font-bold mb-1">{heading}</h1>
                    <p className="text-sm text-white/70">Mỗi thức bánh đều được chế tác thủ công, giao tươi mỗi ngày.</p>
                </div>
                <Link href="/gift-box" className="self-start inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-to-r from-gold-bright to-gold text-ink text-sm font-semibold hover:shadow-gold transition">
                    <i className="fa-solid fa-gift mr-2"></i>Tự chọn hộp quà biếu{" "}
                </Link>
            </div>
        </div>
    </section>
  );
}
