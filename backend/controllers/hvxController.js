const { CaiDat, VungMien, Voucher, BaiViet, DanhGia, LienHe, NguoiDung, DonHang } = require("../models/hvx");
const SanPham = require("../models/SanPham");
const auth = require("../utils/auth");
const { getCatalog, getProduct } = require("../utils/catalog");

const str = (v, max = 2000) => typeof v === "string" && v.trim().length > 0 && v.length <= max;
const fail = (status, msg) => Object.assign(new Error(msg), { status });
const ip = (req) => (req.headers["x-forwarded-for"] || req.ip || "local").split(",")[0].trim();
const publicUser = (u) => ({ id: u._id, email: u.email, name: u.name, phone: u.phone });
const orderOut = ({ _id, is_demo, user_id, ...o }) => ({ order_code: _id, ...o });

// Mỗi handler: (req, res) => dữ liệu trả về; ném fail() để báo lỗi.
const wrap = (fn) => async (req, res) => {
    try { await fn(req, res); }
    catch (e) {
        if (!e.status) console.error(e);
        res.status(e.status || 500).json({ error: e.status ? e.message : "Lỗi máy chủ." });
    }
};

// shortcut: bộ nhớ RAM, mất khi restart; đưa ra Redis nếu chạy nhiều tiến trình.
const fails = new Map();
const tooMany = (k) => { const f = fails.get(k); return f && f.reset > Date.now() && f.n >= 10; };
const noteFail = (k) => { const f = fails.get(k); fails.set(k, f && f.reset > Date.now() ? { ...f, n: f.n + 1 } : { n: 1, reset: Date.now() + 9e5 }); };

// Khớp với BOX_STYLES, GLASS_COLORS trong frontend/lib/giftBox.js.
const BOX_STYLES = [["son-mai", "Sơn Mài Đỏ Son"], ["may-tre", "Mây Tre Đan Phú Vinh"], ["giay-do", "Giấy Dó Hoa Sen"]];
const GLASS_COLORS = [["rose", "Hồng khói"], ["jade", "Xanh ngọc"], ["amber", "Hổ phách"], ["clear", "Trong suốt"]];
const findOption = (list, v) => list.find((o) => o.includes(v));

// Tên và mô tả hộp quà lấy từ bánh trong DB; chỉ lời chúc và người gửi là chữ của khách.
function describeGiftBox(l, cakeNames) {
    const style = findOption(BOX_STYLES, l.box_style), glass = findOption(GLASS_COLORS, l.glass_color);
    // Giỏ lưu từ bản cũ không có card_message: báo tạo lại thay vì âm thầm làm mất lời chúc.
    if (!style || !glass || typeof l.card_message !== "string") throw new Error("Hộp quà không hợp lệ hoặc đã cũ, vui lòng xóa khỏi giỏ và tạo lại.");
    const counts = {};
    for (const n of cakeNames) counts[n] = (counts[n] || 0) + 1;
    let variant = `Vỏ hộp: ${style[1]} · Kính: ${glass[1]} · Bánh: ${Object.entries(counts).map(([n, q]) => `${q}× ${n}`).join(", ")}`;
    if (l.include_tea) variant += " · Kèm 50g Trà Sen Tây Hồ";
    // Đổi dấu " để lời chúc không thể tự đóng ngoặc rồi giả làm phần mô tả.
    const text = (v, max) => String(v || "").trim().slice(0, max).replaceAll('"', "'");
    const message = text(l.card_message, 120), sender = text(l.card_sender, 40);
    if (message) variant += ` · Thiệp: "${message}"${sender ? ` (${sender})` : ""}`;
    return {
        name: `Hộp Quà Tự Chọn ${cakeNames.length} Bánh (${style[1]} · Kính ${glass[1]})`, variant,
        image: `assets/images/hop-qua/hop-qua-${style[0]}-${glass[0]}.jpg`
    };
}

// Tính tiền ở server từ giá trong DB; không tin con số nào do trình duyệt gửi lên.
async function priceOrder(lines, voucherCode) {
    if (!Array.isArray(lines) || !lines.length || lines.length > 50) throw new Error("giỏ hàng trống hoặc quá lớn");
    const items = [];
    for (const l of lines) {
        const quantity = Math.min(99, Math.max(1, parseInt(l.quantity, 10) || 1));
        if (l.product_id === "CUSTOM-GIFT") {
            const need = l.box_type === "6" ? 6 : 4;
            if (!Array.isArray(l.cake_ids) || l.cake_ids.length !== need) throw new Error("hộp quà thiếu bánh");
            let price = (need === 6 ? 110000 : 85000) + (l.include_tea ? 95000 : 0);
            const cakeNames = [];
            for (const id of l.cake_ids) {
                const p = await getProduct(id);
                if (!p) throw new Error("bánh không hợp lệ");
                price += p.price;
                cakeNames.push(p.name);
            }
            items.push({ ...describeGiftBox(l, cakeNames), price, quantity });
            continue;
        }
        const p = await getProduct(l.product_id);
        if (!p) throw new Error("sản phẩm không tồn tại");
        const v = p.variants.find((x) => x.label === l.variant);
        if (!v) throw new Error("phân loại không hợp lệ");
        items.push({ name: p.name, variant: v.label, price: v.price, quantity, image: p.image });
    }
    const site = Object.fromEntries((await CaiDat.find().lean()).map((c) => [c._id, c.value]));
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const shipping = subtotal >= site.freeShippingThreshold ? 0 : site.defaultShippingFee;
    let discount = 0, voucher = null;
    const v = voucherCode && await Voucher.findById(voucherCode).lean();
    if (v && subtotal >= v.min_order) {
        voucher = v._id;
        discount = v.type === "percent" ? Math.min(Math.round(subtotal * v.value / 100), v.max_discount)
            : v.type === "fixed" ? Math.min(v.value, subtotal) : shipping;
    }
    return { items, subtotal, shipping, discount, voucher, total: Math.max(0, subtotal + shipping - discount) };
}

// Toàn bộ dữ liệu giao diện cần (thay cho assets/js/data.js tĩnh). Chỉ đơn demo được công khai.
const duLieu = wrap(async (req, res) => {
    const [cai, vung, vouchers, blog, reviews, orders, catalog] = await Promise.all([
        CaiDat.find().lean(), VungMien.find().lean(), Voucher.find().lean(), BaiViet.find().sort({ date: -1 }).lean(),
        DanhGia.find().sort({ date: -1 }).lean(), DonHang.find({ is_demo: true }).lean(), getCatalog()]);
    res.json({
        site: Object.fromEntries(cai.map((c) => [c._id, c.value])),
        regions: Object.fromEntries(vung.map((v) => [v._id, v.ten])),
        vouchers: Object.fromEntries(vouchers.map(({ _id, ...v }) => [_id, { code: _id, ...v }])),
        blog: blog.map(({ _id, ...b }) => b),
        defaultReviews: reviews.map(({ _id, ...r }) => ({ id: _id, ...r })),
        defaultOrders: orders.map(orderOut),
        ...catalog
    });
});

const me = wrap(async (req, res) => { const u = await auth.currentUser(req); res.json({ user: u ? publicUser(u) : null }); });

const track = wrap(async (req, res) => { // chỉ chủ đơn mới tra được từ server
    const u = await auth.currentUser(req);
    const o = u && await DonHang.findOne({ _id: String(req.query.code || ""), user_id: u._id }).lean();
    res.json({ orders: o ? [orderOut(o)] : [] });
});

const myOrders = wrap(async (req, res) => {
    const u = await auth.currentUser(req);
    if (!u) throw fail(401, "Chưa đăng nhập.");
    res.json({ orders: (await DonHang.find({ user_id: u._id }).sort({ created_at: -1 }).lean()).map(orderOut) });
});

const register = wrap(async (req, res) => {
    const b = req.body || {};
    const email = String(b.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) throw fail(400, "Email không hợp lệ.");
    if (!str(b.name, 100)) throw fail(400, "Vui lòng nhập họ tên.");
    if (typeof b.password !== "string" || b.password.length < 8 || b.password.length > 200) throw fail(400, "Mật khẩu cần ít nhất 8 ký tự.");
    if (await NguoiDung.exists({ email })) throw fail(409, "Email đã được đăng ký.");
    const u = await NguoiDung.create({ email, name: b.name.trim(), phone: String(b.phone || "").slice(0, 30) || null, password_hash: auth.hashPassword(b.password) });
    res.status(201).set("Set-Cookie", auth.sessionCookie(await auth.createSession(u._id))).json({ user: publicUser(u) });
});

const login = wrap(async (req, res) => {
    const b = req.body || {}, k = ip(req);
    if (tooMany(k)) throw fail(429, "Thử sai quá nhiều lần, vui lòng quay lại sau 15 phút.");
    const u = await NguoiDung.findOne({ email: String(b.email || "").trim().toLowerCase() }).lean();
    // Luôn băm một lần dù email không tồn tại để thời gian phản hồi không lộ email nào đã đăng ký.
    const ok = u ? auth.checkPassword(String(b.password || ""), u.password_hash) : (auth.checkPassword("x", auth.hashPassword("y")), false);
    if (!ok) { noteFail(k); throw fail(401, "Email hoặc mật khẩu không đúng."); }
    res.set("Set-Cookie", auth.sessionCookie(await auth.createSession(u._id))).json({ user: publicUser(u) });
});

const logout = wrap(async (req, res) => {
    await auth.destroySession(req);
    res.set("Set-Cookie", auth.sessionCookie("", 0)).json({});
});

const createOrder = wrap(async (req, res) => {
    const b = req.body || {}, c = b.customer || {}, user = await auth.currentUser(req);
    if (!str(c.name, 200) || !/^[0-9\s+\-.]{9,15}$/.test(c.phone || "") || !str(c.address, 500)) throw fail(400, "Thiếu thông tin người nhận.");
    let priced;
    try { priced = await priceOrder(b.lines, b.voucher); } catch (e) { throw fail(400, e.message); }
    let seq = (await DonHang.countDocuments()) + 1, code;
    do { code = `HVX-${new Date().getFullYear()}${String(seq++).padStart(4, "0")}`; } while (await DonHang.exists({ _id: code }));
    const order = {
        _id: code, created_at: new Date().toISOString().slice(0, 19).replace("T", " "), status: "Đã tiếp nhận đơn", status_step: 1,
        customer: { name: c.name.trim(), phone: c.phone.trim(), email: String(c.email || "").slice(0, 200), address: c.address.trim(), note: String(c.note || "").slice(0, 1000) },
        payment_method: str(b.payment_method, 100) ? b.payment_method : "COD", ...priced
    };
    await DonHang.create({ ...order, user_id: user?._id });
    res.status(201).json({ order: orderOut(order) });
});

const createReview = wrap(async (req, res) => {
    const b = req.body || {};
    if (!str(b.id, 60) || !str(b.name, 100) || !str(b.comment, 2000) || !(b.rating >= 1 && b.rating <= 5)
        || !(await SanPham.exists({ slug: String(b.product_slug) }))) throw fail(400, "invalid");
    await DanhGia.create({ _id: b.id, product_slug: b.product_slug, name: b.name, rating: b.rating, comment: b.comment, date: String(b.date || new Date().toISOString().slice(0, 10)) });
    res.status(201).json({});
});

const createContact = wrap(async (req, res) => {
    const b = req.body || {};
    if (!str(b.id, 60) || !str(b.name, 100) || !str(b.message, 5000)) throw fail(400, "invalid");
    await LienHe.create({ _id: b.id, name: b.name, phone: b.phone, email: b.email, subject: b.subject, message: b.message, created_at: String(b.created_at || new Date().toISOString()) });
    res.status(201).json({});
});

module.exports = { duLieu, me, track, myOrders, register, login, logout, createOrder, createReview, createContact };
