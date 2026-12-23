// Đổi sản phẩm Mongo sang hình dạng HVX_DATA mà giao diện đang dùng.
const SanPham = require("../models/SanPham");
const DanhMuc = require("../models/DanhMuc");

const num = (d) => Number(d.toString());
// Ảnh có sẵn trong frontend/public/assets/images, chọn theo tên bánh.
const IMAGES = [["chung", "banh-chung"], ["tet", "banh-tet"], ["pia", "banh-pia"], ["com", "banh-com"], ["dau-xanh", "banh-dau-xanh"], ["nuong", "banh-trung-thu"], ["deo", "banh-trung-thu"]];
const image = (slug) => `assets/images/${(IMAGES.find(([k]) => slug.includes(k)) || [0, "banh-xu-xe"])[1]}.jpg`;

function mapProduct(p, catSlug) {
    const price = num(p.gia);
    return {
        id: p.sku, slug: p.slug, name: p.ten_san_pham, short_desc: p.mo_ta_ngan, description: p.mo_ta_dai,
        category: catSlug[p.id_danh_muc],
        region: { "Bắc": "bac", "Trung": "trung", "Nam": "nam" }[(p.mo_ta_dai.match(/(Bắc|Trung|Nam) Bộ/) || [])[1]] || "bac",
        occasion: p.dip_su_dung, price, weight: "1 phần", shelf_life: p.ghi_chu_bao_quan,
        rating: 4.8, reviews_count: 10 + (p.so_lan_xem % 150), badge: p.noi_bat ? "Nổi bật" : "", featured: p.noi_bat,
        gift_eligible: true, image: image(p.slug), ingredients: p.thanh_phan_tong_quan.split(", "),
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
