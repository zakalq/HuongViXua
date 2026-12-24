
export default function Marquee() {
  return (
    <>
      {/* DẢI CHỮ CHẠY DI SẢN */}
      <div className="marquee-wrap bg-gradient-to-r from-crimson-dark via-crimson to-crimson-dark border-y border-gold-bright/30 text-gold-pale py-3 overflow-hidden whitespace-nowrap" aria-hidden="true">
          <div className="inline-flex items-center gap-10 animate-marquee text-xs font-medium tracking-[0.16em] uppercase">
              <span className="inline-flex items-center gap-2.5"><i className="fa-solid fa-fan text-gold-bright"></i>Bánh Chưng Bếp Củi 12 Tiếng</span>
              <span className="inline-flex items-center gap-2.5"><i className="fa-solid fa-sun text-gold-bright"></i>Bánh Nướng Mật Đường Ủ 12 Tháng</span>
              <span className="inline-flex items-center gap-2.5"><i className="fa-solid fa-leaf text-gold-bright"></i>Cốm Non Làng Vòng Hàng Than</span>
              <span className="inline-flex items-center gap-2.5"><i className="fa-solid fa-star text-gold-bright"></i>Bánh Pía Sầu Riêng Sóc Trăng</span>
              <span className="inline-flex items-center gap-2.5"><i className="fa-solid fa-mug-hot text-gold-bright"></i>Bánh Đậu Xanh Hải Dương</span>
              <span className="inline-flex items-center gap-2.5"><i className="fa-solid fa-gift text-gold-bright"></i>Hộp Quà Sơn Mài & Thiệp Thư Pháp</span>
              <span className="inline-flex items-center gap-2.5"><i className="fa-solid fa-fan text-gold-bright"></i>Bánh Chưng Bếp Củi 12 Tiếng</span>
              <span className="inline-flex items-center gap-2.5"><i className="fa-solid fa-sun text-gold-bright"></i>Bánh Nướng Mật Đường Ủ 12 Tháng</span>
              <span className="inline-flex items-center gap-2.5"><i className="fa-solid fa-leaf text-gold-bright"></i>Cốm Non Làng Vòng Hàng Than</span>
              <span className="inline-flex items-center gap-2.5"><i className="fa-solid fa-star text-gold-bright"></i>Bánh Pía Sầu Riêng Sóc Trăng</span>
              <span className="inline-flex items-center gap-2.5"><i className="fa-solid fa-mug-hot text-gold-bright"></i>Bánh Đậu Xanh Hải Dương</span>
              <span className="inline-flex items-center gap-2.5"><i className="fa-solid fa-gift text-gold-bright"></i>Hộp Quà Sơn Mài & Thiệp Thư Pháp</span>
          </div>
      </div>
    </>
  );
}
