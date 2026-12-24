"use client";
import { useState } from "react";
import { useShop } from "../../shared/shop";
import { KEYS, read, write } from "../../shared/store";

export default function ContactForm() {
  const { toast } = useShop();
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    const val = (id) => e.currentTarget.querySelector("#" + id).value.trim();
    if (val("ctMessage").length < 10) return toast("Nội dung lời nhắn cần ít nhất 10 ký tự.", false);
    const entry = {
      id: "MSG-" + Date.now(), name: val("ctName"), phone: val("ctPhone"), email: val("ctEmail"),
      subject: val("ctSubject"), message: val("ctMessage"), created_at: new Date().toISOString(),
    };
    fetch("/api/contacts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(entry) }).catch(() => {});
    write(KEYS.contacts, [entry, ...read(KEYS.contacts, [])]);
    setSent(true);
    toast("Đã gửi yêu cầu tư vấn thành công!");
  }

  if (sent) {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-emerald-900">
                                  <h5 className="font-bold text-base mb-1"><i className="fa-solid fa-circle-check text-emerald-600 mr-2"></i>Đã tiếp nhận lời nhắn của bạn!</h5>
                                  <p className="text-xs">Cảm ơn bạn đã liên hệ với Hương Vị Xưa. Nhân viên chăm sóc khách hàng sẽ sớm gọi lại theo số điện thoại bạn đã đăng ký.</p>
                              </div>
    );
  }
  return (
    <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div><label className="block text-xs font-semibold mb-1.5">Họ và tên *</label><input type="text" id="ctName" className="w-full px-3.5 py-2.5 rounded-xl border border-crimson/20 bg-white text-sm focus:outline-none focus:border-crimson" placeholder="Nguyễn Minh Quân" required /></div>
                                <div><label className="block text-xs font-semibold mb-1.5">Số điện thoại *</label><input type="tel" id="ctPhone" className="w-full px-3.5 py-2.5 rounded-xl border border-crimson/20 bg-white text-sm focus:outline-none focus:border-crimson" placeholder="09xx xxx xxx" required /></div>
                                <div><label className="block text-xs font-semibold mb-1.5">Email</label><input type="email" id="ctEmail" className="w-full px-3.5 py-2.5 rounded-xl border border-crimson/20 bg-white text-sm focus:outline-none focus:border-crimson" placeholder="ban@example.com" /></div>
                                <div>
                                    <label className="block text-xs font-semibold mb-1.5">Nhu cầu tư vấn</label>
                                    <select id="ctSubject" className="w-full px-3.5 py-2.5 rounded-xl border border-crimson/20 bg-white text-sm focus:outline-none focus:border-crimson">
                                        <option value="Đặt bánh thưởng thức">Đặt bánh thưởng thức / Biếu gia đình</option>
                                        <option value="Đặt tráp cưới hỏi">Đặt tráp Bánh Cốm & Bánh Phu Thê cưới hỏi</option>
                                        <option value="Quà biếu doanh nghiệp">Báo giá Hộp Quà Doanh Nghiệp (từ 20 hộp)</option>
                                        <option value="Hợp tác đại lý">Hợp tác phân phối / Ý kiến đóng góp</option>
                                    </select>
                                </div>
                                <div className="sm:col-span-2"><label className="block text-xs font-semibold mb-1.5">Nội dung chi tiết *</label><textarea id="ctMessage" rows={4} className="w-full px-3.5 py-2.5 rounded-xl border border-crimson/20 bg-white text-sm focus:outline-none focus:border-crimson" placeholder="Chia sẻ loại bánh, số lượng dự kiến và ngày bạn cần nhận bánh..." required></textarea></div>
                                <div className="sm:col-span-2">
                                    <button type="submit" className="px-8 py-3 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white text-sm font-semibold hover:shadow-lg transition btn-shimmer">
                                        <i className="fa-solid fa-paper-plane mr-2"></i>Gửi yêu cầu tư vấn
                                    </button>
                                </div>
                            </form>
  );
}
