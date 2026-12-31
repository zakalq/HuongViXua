const mongoose = require("mongoose");

const sanPhamSchema = new mongoose.Schema({
    _id: { type: Number, required: true },
    ten_san_pham: { type: String, required: [true, "Tên sp phải có"], trim: true},
    slug: { type: String, required: true },
    gia: {
        type: mongoose.Schema.Types.Decimal128,
        required: true,
        validate: {
            validator: function(value) {
                const gia = Number(value.toString());
                return Number.isFinite(gia) && gia >= 0;
            },
            message: "Giá sản phẩm không hợp lệ"
        }
    },
    sku: { type: String, required: true },
    so_luong_ton_kho: { type: Number, default: 0, min: 0 },
    noi_bat: { type: Boolean, default: false },
    so_lan_xem: { type: Number, default: 0,  min: 0},
    trang_thai: { type: String, enum: ["hien", "an"], default: "hien"},
    hinh_chinh: { type: String, default: "" },
    id_danh_muc: { type: Number, required: true, ref: "DanhMuc" },
    id_thuong_hieu: { type: Number, required: true, ref: "ThuongHieu" },
    mo_ta_ngan: { type: String, default: "" },
    mo_ta_dai: { type: String, default: "" },
    mui_huong_chinh: { type: String, default: "" },
    huong_dan_su_dung: { type: String, default: "" },
    canh_bao_an_toan: { type: String, default: "" },
    thanh_phan_tong_quan: { type: String, default: "" },
    ghi_chu_bao_quan: { type: String, default: "" },
    do_toa_mui: { type: String, enum: ["nhe", "vua", "manh"], default: "vua" },
    tao_cam_xuc: { type: [String], default: [] },
    dip_su_dung: { type: [String], default: [] },
    mua_phu_hop: { type: [String], default: [] }
}, {
    timestamps: {
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
});

module.exports = mongoose.model( "SanPham", sanPhamSchema, "SanPham");
