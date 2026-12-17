// Tính tiền đơn hàng ở server từ giá trong DB; không tin con số nào do trình duyệt gửi lên.
// Quy tắc giống getCartSummary() trong assets/js/app.js — sửa một nơi thì sửa cả hai.
const { db } = require('./db');

const settings = () => Object.fromEntries(db.prepare('SELECT * FROM settings').all().map((r) => [r.key, JSON.parse(r.value)]));

function priceOrder(lines, voucherCode) {
  if (!Array.isArray(lines) || !lines.length || lines.length > 50) throw new Error('giỏ hàng trống hoặc quá lớn');
  const items = [];
  for (const l of lines) {
    const quantity = Math.min(99, Math.max(1, parseInt(l.quantity, 10) || 1));
    if (l.product_id === 'CUSTOM-GIFT') {
      const need = l.box_type === '6' ? 6 : 4;
      if (!Array.isArray(l.cake_ids) || l.cake_ids.length !== need) throw new Error('hộp quà thiếu bánh');
      let price = (need === 6 ? 110000 : 85000) + (l.include_tea ? 95000 : 0);
      for (const id of l.cake_ids) {
        const p = db.prepare('SELECT price FROM products WHERE id = ?').get(id);
        if (!p) throw new Error('bánh không hợp lệ');
        price += p.price;
      }
      items.push({ name: String(l.name || 'Hộp Quà Tự Chọn').slice(0, 200), variant: String(l.variant || '').slice(0, 600), price, quantity, image: 'assets/images/hop-qua.jpg' });
      continue;
    }
    const row = db.prepare('SELECT data FROM products WHERE id = ?').get(l.product_id);
    if (!row) throw new Error('sản phẩm không tồn tại');
    const p = JSON.parse(row.data);
    const v = p.variants?.length ? p.variants.find((x) => x.label === l.variant) : (l.variant === p.weight ? { label: p.weight, price: p.price } : null);
    if (!v) throw new Error('phân loại không hợp lệ');
    items.push({ name: p.name, variant: v.label, price: v.price, quantity, image: p.image });
  }
  const site = settings();
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal >= site.freeShippingThreshold ? 0 : site.defaultShippingFee;
  let discount = 0, voucher = null;
  const v = voucherCode && db.prepare('SELECT * FROM vouchers WHERE code = ?').get(voucherCode);
  if (v && subtotal >= v.min_order) {
    voucher = v.code;
    discount = v.type === 'percent' ? Math.min(Math.round(subtotal * v.value / 100), v.max_discount)
      : v.type === 'fixed' ? Math.min(v.value, subtotal) : shipping;
  }
  return { items, subtotal, shipping, discount, voucher, total: Math.max(0, subtotal + shipping - discount) };
}

module.exports = { priceOrder };

if (require.main === module) { // node db/pricing.js → tự kiểm tra
  const assert = require('assert');
  const p = JSON.parse(db.prepare("SELECT data FROM products WHERE id='HVX-01'").get().data);
  const a = priceOrder([{ product_id: 'HVX-01', variant: p.variants[0].label, quantity: 1 }], null);
  assert.deepStrictEqual([a.subtotal, a.shipping, a.total], [165000, 30000, 195000]);
  const b = priceOrder([{ product_id: 'HVX-01', variant: p.variants[0].label, quantity: 4 }], 'HUONGXUA10');
  assert.deepStrictEqual([b.subtotal, b.shipping, b.discount, b.total], [660000, 0, 66000, 594000]);
  assert.throws(() => priceOrder([{ product_id: 'HVX-01', variant: 'giá rẻ', quantity: 1 }]));
  assert.throws(() => priceOrder([{ product_id: 'NOPE', quantity: 1 }]));
  console.log('pricing ok');
}
