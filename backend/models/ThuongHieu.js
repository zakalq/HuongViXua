const mongoose = require("mongoose");

const thuongHieuSchema = new mongoose.Schema({
    _id: { type: Number, required: true },
    ten: { type: String, required: [true, "Tên thương hiệu phải có"], trim: true},
    thu_tu_hien_thi: { type: Number, default: 0, min: 0 },
    mo_ta: { type: String, default: "" },
    logo_url: { type: String, default: "" },
    trang_thai: { type: Boolean, default: true }
}, {
    timestamps: {
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
});

module.exports = mongoose.model( "ThuongHieu", thuongHieuSchema, "ThuongHieu");
