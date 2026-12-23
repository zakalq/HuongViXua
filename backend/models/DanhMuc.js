const mongoose = require("mongoose");

const danhMucSchema = new mongoose.Schema({
    _id: { type: Number, required: true},
    ten: { type: String, required: [true, "Tên không được để trống"], trim: true},
    slug: { type: String, required: true },
    trang_thai: { type: Boolean, default: true },
    thu_tu_hien_thi: { type: Number, default: 0, min: 0 },
    image_url: { type: String, default: "" }
}, {
    timestamps: {
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
});

module.exports = mongoose.model( "DanhMuc", danhMucSchema, "DanhMucSanPham");
