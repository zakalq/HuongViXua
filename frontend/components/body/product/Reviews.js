"use client";
import { useShop } from "../../shared/shop";
import { KEYS, useStored, write } from "../../shared/store";
import { Stars } from "../../shared/ui";
import { formatDateVi } from "../../../lib/format";

const field = "w-full px-3.5 py-2.5 rounded-xl border border-crimson/20 bg-white text-sm focus:outline-none focus:border-crimson";

export default function Reviews({ product }) {
  const { data, toast } = useShop();
  const all = useStored(KEYS.reviews, null) || data.defaultReviews;
  const list = all.filter((r) => r.product_slug === product.slug);

  function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const name = f.name.trim(), comment = f.comment.trim();
    if (name.length < 2 || comment.length < 8) return toast("Vui lòng nhập họ tên và cảm nhận tối thiểu 8 ký tự.", false);
    const review = { id: "REV-" + Date.now(), product_slug: product.slug, name, rating: Number(f.rating) || 5, comment, date: new Date().toISOString().slice(0, 10) };
    fetch("/api/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(review) }).catch(() => {});
    write(KEYS.reviews, [review, ...all]);
    e.target.reset();
    toast(`Cảm ơn bạn đã gửi cảm nhận về "${product.name}"!`);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-16 pt-12 border-t border-crimson/15" id="reviews">
      <div className="lg:col-span-7">
        <h2 className="font-serif text-3xl font-bold text-crimson mb-5">Cảm Nhận Từ Thực Khách</h2>
        {!list.length ? (
          <div className="bg-cream-card border border-crimson/15 rounded-2xl p-6 text-sm text-ink-muted">Chưa có đánh giá riêng cho thức bánh này. Hãy là người đầu tiên chia sẻ cảm nhận nhé!</div>
        ) : (
          <div className="space-y-4">
            {list.map((rev, i) => (
              <div key={rev.id || i} className="bg-cream-card border border-crimson/15 rounded-2xl p-5">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2.5"><span className="font-semibold text-sm">{rev.name}</span><Stars rating={rev.rating} /></div>
                  <span className="text-xs text-ink-muted">{formatDateVi(rev.date)}</span>
                </div>
                <p className="text-sm text-ink-muted">{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="lg:col-span-5">
        <div className="bg-cream-card border border-crimson/15 rounded-3xl p-6 shadow-sm">
          <h3 className="font-serif text-3xl font-bold text-crimson mb-1">Gửi Đánh Giá Của Bạn</h3>
          <p className="text-xs text-ink-muted mb-5">Chia sẻ hương vị bạn cảm nhận để giúp những thực khách khác chọn đúng vị bánh ưng ý.</p>
          <form onSubmit={submit} className="space-y-4">
            <label className="block text-xs font-semibold">Họ và tên *
              <input type="text" name="name" className={`${field} mt-1 font-normal`} placeholder="Ví dụ: Chị Minh Ngọc" required />
            </label>
            <label className="block text-xs font-semibold">Mức độ hài lòng
              <select name="rating" className={`${field} mt-1 font-normal`}>
                <option value="5">★★★★★ — Tuyệt hảo, chuẩn vị xưa</option>
                <option value="4">★★★★☆ — Rất ngon, sẽ mua lại</option>
                <option value="3">★★★☆☆ — Khá ổn</option>
                <option value="2">★★☆☆☆ — Chưa hợp khẩu vị</option>
                <option value="1">★☆☆☆☆ — Cần cải thiện</option>
              </select>
            </label>
            <label className="block text-xs font-semibold">Cảm nhận của bạn *
              <textarea name="comment" rows={3} className={`${field} mt-1 font-normal`} placeholder="Vỏ bánh, độ ngọt, mùi thơm hay cách đóng gói..." required />
            </label>
            <button type="submit" className="w-full py-3 rounded-full bg-crimson text-white text-sm font-semibold hover:bg-crimson-dark transition">Gửi đánh giá ngay</button>
          </form>
        </div>
      </div>
    </div>
  );
}
