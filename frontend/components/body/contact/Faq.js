
export default function Faq() {
  return (
    <>
          {/* FAQ Accordion thuần HTML5 + Tailwind */}
          <div className="bg-cream-card border border-crimson/15 rounded-3xl p-6 sm:p-10 shadow-sm">
              <div className="text-center mb-8">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson">Giải Đáp Nhanh</span>
                  <h3 className="font-serif text-3xl md:text-4xl font-bold text-crimson mt-1">Câu Hỏi Thường Gặp</h3>
              </div>
              <div className="max-w-3xl mx-auto divide-y divide-crimson/15">
                  <details open className="group py-4">
                      <summary className="flex items-center justify-between cursor-pointer font-semibold text-sm text-ink list-none">
                          <span>Bánh tại Hương Vị Xưa có dùng chất bảo quản không? Bảo quản được bao lâu?</span>
                          <i className="fa-solid fa-chevron-down text-xs text-crimson transition-transform group-open:rotate-180"></i>
                      </summary>
                      <p className="text-xs text-ink-muted leading-relaxed mt-3">100% bánh của Hương Vị Xưa không sử dụng chất bảo quản hay phẩm màu tổng hợp. Bánh cốm, bánh phu thê tươi dùng ngon nhất trong 4 ngày; bánh chưng 5–14 ngày; bánh nướng 15 ngày; bánh đậu xanh và bánh in 30–45 ngày.</p>
                  </details>
                  <details className="group py-4">
                      <summary className="flex items-center justify-between cursor-pointer font-semibold text-sm text-ink list-none">
                          <span>Tiệm có giao hàng đi các tỉnh ngoài Hà Nội không?</span>
                          <i className="fa-solid fa-chevron-down text-xs text-crimson transition-transform group-open:rotate-180"></i>
                      </summary>
                      <p className="text-xs text-ink-muted leading-relaxed mt-3">Có! Chúng tôi giao hỏa tốc 2 giờ trong nội thành Hà Nội và gửi chuyển phát nhanh hàng không (1–2 ngày) đi TP. Hồ Chí Minh, Đà Nẵng và toàn quốc.</p>
                  </details>
                  <details className="group py-4">
                      <summary className="flex items-center justify-between cursor-pointer font-semibold text-sm text-ink list-none">
                          <span>Đặt tráp cưới hỏi hoặc hộp quà tự thiết kế cần đặt trước bao lâu?</span>
                          <i className="fa-solid fa-chevron-down text-xs text-crimson transition-transform group-open:rotate-180"></i>
                      </summary>
                      <p className="text-xs text-ink-muted leading-relaxed mt-3">Với hộp quà tự chọn dưới 10 hộp, bạn có thể đặt và nhận ngay trong ngày. Với tráp cưới hỏi (50–100 bánh) hoặc đơn quà doanh nghiệp in logo, vui lòng đặt trước 2–5 ngày.</p>
                  </details>
              </div>
          </div>
    </>
  );
}
