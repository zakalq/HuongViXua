const WISHES = ["Chúc gia đình bình an, sum vầy!", "Tri ân đối tác — Vạn sự hanh thông!", "Gửi trọn hương vị quê nhà đến người thương."];

export default function TeaAndCard({ includeTea, setIncludeTea, message, setMessage, sender, setSender }) {
  return (
    <>
      {/* Bước 3 */}
                          <div className="bg-cream-card border border-crimson/15 rounded-3xl p-6 shadow-sm space-y-4">
                              <div className="flex items-center gap-3">
                                  <span className="px-3 py-1 rounded-full bg-crimson text-white text-xs font-bold">Bước 3</span>
                                  <h3 className="font-serif text-3xl font-bold text-crimson">Thêm Trà & Soạn Thiệp Thư Pháp</h3>
                              </div>

                              <label htmlFor="includeTeaSwitch" className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-cream-soft cursor-pointer">
                                  <div className="flex items-center gap-3">
                                      <input type="checkbox" id="includeTeaSwitch" checked={includeTea} onChange={(e) => setIncludeTea(e.target.checked)} className="w-5 h-5 accent-crimson rounded" />
                                      <div>
                                          <div className="font-bold text-sm">Kèm hũ Trà Sen Tây Hồ 50g</div>
                                          <div className="text-xs text-ink-muted">Ướp gạo sen tươi thủ công, đựng hũ thiếc vàng đồng sang trọng</div>
                                      </div>
                                  </div>
                                  <span className="font-bold text-crimson text-sm whitespace-nowrap">+95.000đ</span>
                              </label>

                              <div>
                                  <label htmlFor="cardMessageInput" className="block text-xs font-semibold mb-1.5">Lời chúc viết lên thiệp giấy dó (miễn phí)</label>
                                  <textarea id="cardMessageInput" value={message} onChange={(e) => setMessage(e.target.value)} rows={2} maxLength={120} className="w-full px-3.5 py-2.5 rounded-xl border border-crimson/20 bg-white text-sm focus:outline-none focus:border-crimson" placeholder="Ví dụ: Kính chúc gia đình một mùa đoàn viên an khang, tròn đầy yêu thương!"></textarea>
                                  <div className="flex flex-wrap gap-1.5 mt-2">
          {WISHES.map((w) => (
            <button key={w} type="button" onClick={() => setMessage(w)} className="px-3 py-1 rounded-full bg-cream-soft text-xs text-ink hover:bg-crimson hover:text-white transition">{w}</button>
          ))}
        </div>
                              </div>

                              <div>
                                  <label htmlFor="cardSenderInput" className="block text-xs font-semibold mb-1.5">Ký tên người tặng</label>
                                  <input type="text" id="cardSenderInput" value={sender} onChange={(e) => setSender(e.target.value)} maxLength={40} className="w-full px-3.5 py-2.5 rounded-xl border border-crimson/20 bg-white text-sm focus:outline-none focus:border-crimson" placeholder="Ví dụ: Gia đình Minh Anh" />
                              </div>
                          </div>
    </>
  );
}
