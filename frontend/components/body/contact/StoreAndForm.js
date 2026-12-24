import ContactForm from "./ContactForm";

export default function StoreAndForm() {
  return (
    <>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
              <div className="lg:col-span-5">
                  <div className="bg-cream-card border border-crimson/15 rounded-3xl p-6 sm:p-8 h-full shadow-sm">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson">Ghé Thăm Tiệm Bánh</span>
                      <h3 className="font-serif text-3xl font-bold text-crimson mt-1 mb-6">Cửa Hàng Phố Cổ Hà Nội</h3>

                      <div className="space-y-4 text-xs mb-6">
                          <div className="flex gap-3.5 items-start">
                              <div className="w-11 h-11 rounded-xl bg-crimson-soft text-crimson flex items-center justify-center shrink-0 text-base"><i className="fa-solid fa-location-dot"></i></div>
                              <div><div className="font-semibold text-sm text-ink">Địa chỉ bếp & cửa hàng chính</div><div className="text-ink-muted mt-0.5">38 Hàng Điếu, Quận Hoàn Kiếm, Hà Nội</div></div>
                          </div>
                          <div className="flex gap-3.5 items-start">
                              <div className="w-11 h-11 rounded-xl bg-crimson-soft text-crimson flex items-center justify-center shrink-0 text-base"><i className="fa-solid fa-phone"></i></div>
                              <div><div className="font-semibold text-sm text-ink">Hotline đặt bánh & Zalo 24/7</div><div className="text-ink-muted mt-0.5">0904 868 986 (Tư vấn tráp cưới & doanh nghiệp)</div></div>
                          </div>
                          <div className="flex gap-3.5 items-start">
                              <div className="w-11 h-11 rounded-xl bg-crimson-soft text-crimson flex items-center justify-center shrink-0 text-base"><i className="fa-solid fa-envelope"></i></div>
                              <div><div className="font-semibold text-sm text-ink">Email tiếp nhận báo giá</div><div className="text-ink-muted mt-0.5">tiembanh@huongvixua.vn</div></div>
                          </div>
                          <div className="flex gap-3.5 items-start">
                              <div className="w-11 h-11 rounded-xl bg-crimson-soft text-crimson flex items-center justify-center shrink-0 text-base"><i className="fa-regular fa-clock"></i></div>
                              <div><div className="font-semibold text-sm text-ink">Giờ mở cửa</div><div className="text-ink-muted mt-0.5">07:30 – 21:00 tất cả các ngày trong tuần (kể cả Lễ, Tết)</div></div>
                          </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-cream-soft text-xs">
                          <div className="font-bold text-crimson mb-1"><i className="fa-solid fa-building-circle-check mr-1"></i>Chiết khấu Quà Doanh Nghiệp</div>
                          <p className="text-ink-muted leading-relaxed">Đặt từ 20 hộp quà biếu trở lên được chiết khấu 12% – 25%, miễn phí in thiệp logo thương hiệu và xuất hóa đơn VAT đầy đủ.</p>
                      </div>
                  </div>
              </div>

              <div className="lg:col-span-7">
                  <div className="bg-cream-card border border-crimson/15 rounded-3xl p-6 sm:p-8 h-full shadow-sm">
                      <h3 className="font-serif text-3xl font-bold text-crimson mb-1">Gửi Lời Nhắn Cho Hương Vị Xưa</h3>
                      <p className="text-xs text-ink-muted mb-6">Điền thông tin bên dưới, nghệ nhân tư vấn của chúng tôi sẽ liên hệ lại trong vòng 30 phút.</p>

                      <ContactForm />
                  </div>
              </div>
          </div>
    </>
  );
}
