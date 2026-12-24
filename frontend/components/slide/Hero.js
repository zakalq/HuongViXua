import Link from "next/link";
import Spotlight from "./Spotlight";

export default function Hero() {
  return (
    <>
      {/* CINEMATIC HERO + FLOATING SPOTLIGHT CARD */}
      <section className="relative min-h-[660px] flex items-center overflow-hidden bg-[#1B0E0A]">
          <div className="absolute -inset-5 bg-cover bg-center animate-ken-burns" style={{ backgroundImage: "url('/assets/images/hero-banner.jpg')" }}></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#180B08]/95 via-[#380F0C]/80 to-[#180B08]/45"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 w-full">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-7">
                      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 border border-gold-bright/50 text-gold-bright text-xs font-semibold uppercase tracking-[0.14em] backdrop-blur-sm mb-5">
                          <i className="fa-solid fa-award"></i> Di Sản Thủ Công Việt Nam · Từ 1986{" "}
                      </span>
                      <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.04] text-[#FFFBF4] drop-shadow mb-5">
                          Gìn Giữ Hồn Quê<br />
                          Trong Từng <span className="text-gold-gradient italic">Nếp Bánh Xưa</span>
                      </h1>
                      <p className="text-base sm:text-lg text-white/70 max-w-xl leading-relaxed mb-8">
                          Từ nồi bánh chưng bếp củi 12 tiếng, bánh nướng mật đường ủ năm đến cốm non Làng Vòng và bánh Pía Sóc Trăng — mỗi thức bánh là một tuyệt tác thủ công trao gửi tình thân.
                      </p>
                      <div className="flex flex-wrap gap-3 mb-10">
                          <Link href="/products" className="px-7 py-3.5 rounded-full bg-gradient-to-r from-gold-bright to-gold text-ink font-semibold text-sm hover:shadow-gold hover:-translate-y-0.5 transition btn-shimmer">
                              {" "}Khám phá tiệm bánh <i className="fa-solid fa-arrow-right ml-1.5"></i>
                          </Link>
                          <Link href="/gift-box" className="px-7 py-3.5 rounded-full border border-white/60 text-white font-medium text-sm hover:bg-white hover:text-ink transition">
                              <i className="fa-solid fa-gift mr-2 text-gold-bright"></i>Tự chọn hộp quà biếu{" "}
                          </Link>
                      </div>

                      <div className="flex flex-wrap gap-8 pt-6 border-t border-gold-bright/25">
                          <div>
                              <div className="font-serif text-4xl font-bold text-gold-bright leading-none">40+</div>
                              <div className="text-xs text-white/60 mt-1">Năm giữ lửa nghề</div>
                          </div>
                          <div>
                              <div className="font-serif text-4xl font-bold text-gold-bright leading-none">100%</div>
                              <div className="text-xs text-white/60 mt-1">Không chất bảo quản</div>
                          </div>
                          <div>
                              <div className="font-serif text-4xl font-bold text-gold-bright leading-none">3 Miền</div>
                              <div className="text-xs text-white/60 mt-1">Tinh hoa Bắc · Trung · Nam</div>
                          </div>
                      </div>
                  </div>

                  <Spotlight />
              </div>
          </div>
      </section>
    </>
  );
}
