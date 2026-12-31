// node controllers/hvxController.test.js (không cần MongoDB)
const assert = require("assert");
const catalog = require("../utils/catalog");
const auth = require("../utils/auth");
const { CaiDat, DonHang } = require("../models/hvx");

const cakes = { A: { id: "A", name: "Bánh Cốm", price: 10000 }, B: { id: "B", name: "Bánh Gai", price: 20000 } };
catalog.getProduct = async (id) => cakes[id] || null;
auth.currentUser = async () => null;
CaiDat.find = () => ({ lean: async () => [{ _id: "freeShippingThreshold", value: 500000 }, { _id: "defaultShippingFee", value: 30000 }] });
DonHang.countDocuments = async () => 0;
DonHang.exists = async () => null;
let saved;
DonHang.create = async (o) => { saved = o; };
const { createOrder } = require("./hvxController");

async function order(line) {
    const res = { code: 200, status(c) { this.code = c; return this; }, json(b) { this.body = b; } };
    saved = null;
    await createOrder({ body: { customer: { name: "An", phone: "0900000000", address: "Hà Nội" }, lines: [line] } }, res);
    return res;
}

(async () => {
    const { giftBoxItem } = await import("../../frontend/lib/cart.js");
    const item = giftBoxItem({
        size: 4, style: "Mây Tre Đan Phú Vinh", glassColor: "jade", glassColorName: "Xanh ngọc", includeTea: true,
        message: " Chúc Tết ", sender: "An", cakes: [cakes.A, cakes.A, cakes.B, cakes.A]
    });

    // Đơn thật: server tạo ra đúng những gì giỏ hàng đã hiện.
    assert.equal((await order(item)).code, 201);
    const { name, variant, price, image } = saved.items[0];
    assert.deepEqual({ name, variant, price, image: "/" + image }, { name: item.name, variant: item.variant, price: item.price, image: item.image });

    // Tên, mô tả, giá giả từ trình duyệt bị bỏ qua.
    await order({ ...item, name: "giả", variant: "4× Bánh đắt tiền", price: 1 });
    assert.deepEqual([saved.items[0].name, saved.items[0].variant, saved.items[0].price], [item.name, item.variant, item.price]);

    // Lời chúc không thể thoát khỏi dấu ngoặc.
    await order({ ...item, include_tea: false, card_message: 'x" · Kèm 50g Trà Sen Tây Hồ', card_sender: "" });
    assert.ok(saved.items[0].variant.endsWith(`Thiệp: "x' · Kèm 50g Trà Sen Tây Hồ"`));

    for (const bad of [{ box_style: "constructor" }, { glass_color: undefined }, { card_message: undefined }, { cake_ids: ["A"] }, { cake_ids: ["A", "A", "A", "Z"] }]) {
        assert.equal((await order({ ...item, ...bad })).code, 400);
        assert.equal(saved, null);
    }
    console.log("ok");
})();
