// node lib/cart.test.mjs
import assert from "assert";
import { summarize, addItem, setQty, giftBoxItem, voucherResult } from "./cart.js";

const data = { site: { freeShippingThreshold: 300000, defaultShippingFee: 30000 }, vouchers: { P10: { code: "P10", type: "percent", value: 10, max_discount: 15000, min_order: 100000 } } };
const cake = { id: "A", name: "Bánh", price: 100000, weight: "1 cái", slug: "a", image: "x" };

let items = addItem(addItem([], cake, 0, 2), cake, 0, 1);
assert.equal(items.length, 1);
assert.equal(items[0].quantity, 3);
assert.equal(addItem(items, cake, 0, 500)[0].quantity, 99);
assert.deepEqual(setQty(items, items[0].key, 0), []);
const s = summarize(items, "P10", data);
assert.deepEqual([s.subtotal, s.shipping, s.discount, s.total], [300000, 0, 15000, 285000]);
assert.equal(voucherResult("p10", 50000, data).ok, false);
assert.equal(voucherResult(" p10 ", 200000, data).code, "P10");
assert.equal(giftBoxItem({ size: 4, style: "S", includeTea: true, message: "", sender: "", cakes: [cake, cake, cake, cake] }).price, 580000);
console.log("ok");
