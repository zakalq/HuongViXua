// Các collection phụ của web bán hàng. Gom một file vì mỗi cái chỉ vài dòng.
const mongoose = require("mongoose");
const { Schema, model } = mongoose;
const opt = { versionKey: false };

exports.CaiDat = model("CaiDat", new Schema({ _id: String, value: Schema.Types.Mixed }, opt), "CaiDat");
exports.VungMien = model("VungMien", new Schema({ _id: String, ten: String }, opt), "VungMien");
exports.Voucher = model("Voucher", new Schema({ _id: String, type: String, value: Number, max_discount: Number, min_order: Number, label: String }, opt), "VouCher");
exports.BaiViet = model("BaiViet", new Schema({ _id: String, date: String }, { ...opt, strict: false }), "BaiViet");
exports.DanhGia = model("DanhGia", new Schema({ _id: String, product_slug: String, name: String, rating: Number, comment: String, date: String }, opt), "DanhGia");
exports.LienHe = model("LienHe", new Schema({ _id: String }, { ...opt, strict: false }), "LienHe");
exports.NguoiDung = model("NguoiDung", new Schema({
    email: { type: String, required: true, unique: true }, name: String, phone: String, password_hash: String,
    created_at: { type: Date, default: Date.now }
}, opt), "NguoiDung");
exports.Phien = model("Phien", new Schema({ _id: String, user_id: Schema.Types.ObjectId, expires_at: Number }, opt), "Phien");
exports.DonHang = model("DonHang", new Schema({
    _id: String, created_at: String, status: String, status_step: Number, customer: Object, payment_method: String,
    items: Array, subtotal: Number, shipping: Number, discount: Number, voucher: String, total: Number,
    is_demo: { type: Boolean, default: false }, user_id: Schema.Types.ObjectId
}, opt), "DonHang");
