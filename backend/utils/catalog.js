// Đổi sản phẩm Mongo sang hình dạng HVX_DATA mà giao diện đang dùng.
const fs = require("fs");
const path = require("path");
const SanPham = require("../models/SanPham");
const DanhMuc = require("../models/DanhMuc");

const num = (d) => Number(d.toString());
const PUBLIC_DIR = path.resolve(__dirname, "../../frontend/public");
// 25 thư mục loại bánh trong frontend/public/assets/images/<loai-banh>/<slug>.jpg
const CAKE_DIRS = [
    "banh-chung", "banh-tet", "banh-pia", "banh-deo", "banh-nuong",
    "banh-com", "banh-phu-the", "banh-dau-xanh", "banh-gai", "banh-it",
    "banh-beo", "banh-nam", "banh-ram", "banh-in", "banh-to",
    "banh-lot", "banh-da-lon", "banh-u", "banh-su-se", "banh-me-xung",
    "banh-trang-nuong", "banh-khoai-mi", "banh-ran", "banh-cuon-ngot", "banh-quy-bo",
];
const VARIANTS = ["truyen-thong", "thap-cam", "dac-biet", "mini"];
const FALLBACK = {
    "banh-me-xung": "assets/images/banh-to/banh-to-truyen-thong.jpg",
    "banh-cuon-ngot": "assets/images/banh-it/banh-it-truyen-thong.jpg",
};
const exists = (rel) => fs.existsSync(path.join(PUBLIC_DIR, rel));

function image(p) {
    const slug = String(p.slug || "");
    const dir = CAKE_DIRS.find((k) => slug === k || slug.startsWith(`${k}-`));
    if (dir) {
        const variant = VARIANTS.find((v) => slug === `${dir}-${v}`);
        if (variant) {
            const exact = `assets/images/${dir}/${dir}-${variant}.jpg`;
            if (exists(exact)) return exact;
        }
        const base = `assets/images/${dir}/${dir}-truyen-thong.jpg`;
        if (exists(base)) return base;
        if (FALLBACK[dir] && exists(FALLBACK[dir])) return FALLBACK[dir];
    }
    const raw = typeof p.hinh_chinh === "string" ? p.hinh_chinh.trim().replace(/^\/+/, "") : "";
    if (raw.startsWith("assets/images/") && exists(raw)) return raw;
    return "assets/images/banh-phu-the/banh-phu-the-truyen-thong.jpg";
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
