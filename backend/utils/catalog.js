// Đổi sản phẩm Mongo sang hình dạng HVX_DATA mà giao diện đang dùng.
const SanPham = require("../models/SanPham");
const DanhMuc = require("../models/DanhMuc");

const num = (d) => Number(d.toString());
// Ảnh có sẵn trong frontend/public/assets/images, khớp theo tiền tố slug tên bánh.
const IMAGES = [
    ["banh-chung", "banh-chung"],
    ["banh-tet", "banh-tet"],
    ["banh-pia", "banh-pia"],
    ["banh-deo", "banh-deo"],
    ["banh-nuong", "banh-trung-thu"],
    ["banh-com", "banh-com"],
    ["banh-phu-the", "banh-xu-xe"],
    ["banh-dau-xanh", "banh-dau-xanh"],
    ["banh-gai", "banh-gai"],
    ["banh-it", "banh-it"],
    ["banh-beo", "banh-beo"],
    ["banh-nam", "banh-nam"],
    ["banh-ram", "banh-ram"],
    ["banh-in", "banh-in"],
    ["banh-to", "banh-to"],
    ["banh-lot", "banh-lot"],
    ["banh-da-lon", "banh-da-lon"],
    ["banh-u", "banh-u"],
    ["banh-su-se", "banh-su-se"],
    ["banh-khoai-mi", "banh-khoai-mi"],
    // Tạm ghép ảnh cùng tông cho 5 loại bánh chưa tạo kịp do giới hạn lượt tạo ảnh:
    ["banh-me-xung", "banh-to"],
    ["banh-trang-nuong", "banh-pia"],
    ["banh-ran", "banh-pia"],
    ["banh-cuon-ngot", "banh-it"],
    ["banh-quy-bo", "banh-dau-xanh"],
];

function image(p) {
    const raw = typeof p.hinh_chinh === "string" ? p.hinh_chinh.trim().replace(/^\/+/, "") : "";
    if (raw.startsWith("assets/images/")) return raw;
    const slug = String(p.slug || "");
    const hit = IMAGES.find(([prefix]) => slug === prefix || slug.startsWith(`${prefix}-`));
    return `assets/images/${(hit || [0, "banh-xu-xe"])[1]}.jpg`;
}

function mapProduct(p, catSlug) {
    const price = num(p.gia);
    return {
        id: p.sku, slug: p.slug, name: p.ten_san_pham, short_desc: p.mo_ta_ngan, description: p.mo_ta_dai,
        category: catSlug[p.id_danh_muc],
        region: { "Bắc": "bac", "Trung": "trung", "Nam": "nam" }[(p.mo_ta_dai.match(/(Bắc|Trung|Nam) Bộ/) || [])[1]] || "bac",
        occasion: p.dip_su_dung, price, weight: "1 phần", shelf_life: p.ghi_chu_bao_quan,
        rating: 4.8, reviews_count: 10 + (p.so_lan_xem % 150), badge: p.noi_bat ? "Nổi bật" : "", featured: p.noi_bat,
        gift_eligible: true, image: image(p), ingredients: p.thanh_phan_tong_quan.split(", "),
        tea_pairing: { tea: "Trà Shan Tuyết", note: p.huong_dan_su_dung }, variants: [{ label: "1 phần", price }]
    };
}

async function getCatalog() {
    const [sp, dm] = await Promise.all([SanPham.find({ trang_thai: "hien" }).sort({ _id: 1 }).lean(), DanhMuc.find().sort({ thu_tu_hien_thi: 1 }).lean()]);
    const catSlug = Object.fromEntries(dm.map((d) => [d._id, d.slug]));
    return {
        categories: Object.fromEntries(dm.filter((d) => d.trang_thai).map((d) => [d.slug, d.ten])),
        products: sp.map((p) => mapProduct(p, catSlug))
    };
}

// id giao diện = sku, ví dụ "HVX-0007". Trả null nếu không có hoặc đang ẩn.
async function getProduct(sku) {
    const p = await SanPham.findOne({ sku: String(sku), trang_thai: "hien" }).lean();
    if (!p) return null;
    const dm = await DanhMuc.findById(p.id_danh_muc).lean();
    return mapProduct(p, { [p.id_danh_muc]: dm?.slug });
}

module.exports = { getCatalog, getProduct };
