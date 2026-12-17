// SQLite (node:sqlite, Node >= 22.5): mở DB, tạo bảng, nạp dữ liệu mẫu, dựng lại window.HVX_DATA.
const { DatabaseSync } = process.getBuiltinModule('node:sqlite');
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIR = path.join(process.cwd(), 'db'); // bundler làm __dirname sai chỗ

const db = new DatabaseSync(path.join(DIR, 'hvx.db'));
db.exec('PRAGMA foreign_keys = ON');
db.exec(fs.readFileSync(path.join(DIR, 'schema.sql'), 'utf8'));

function seed() {
  if (db.prepare('SELECT COUNT(*) n FROM products').get().n) return;
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(DIR, 'seed-data.js'), 'utf8'), ctx);
  const D = ctx.window.HVX_DATA, J = JSON.stringify;
  db.exec('BEGIN');
  for (const [k, v] of Object.entries(D.site)) db.prepare('INSERT INTO settings VALUES (?,?)').run(k, J(v));
  for (const [k, v] of Object.entries(D.categories)) db.prepare('INSERT INTO categories VALUES (?,?)').run(k, v);
  for (const [k, v] of Object.entries(D.regions)) db.prepare('INSERT INTO regions VALUES (?,?)').run(k, v);
  for (const v of Object.values(D.vouchers))
    db.prepare('INSERT INTO vouchers VALUES (?,?,?,?,?,?)').run(v.code, v.type, v.value, v.max_discount, v.min_order, v.label);
  for (const p of D.products)
    db.prepare('INSERT INTO products VALUES (?,?,?,?,?,?,?,?)').run(p.id, p.slug, p.name, p.category, p.region, p.price, p.featured ? 1 : 0, J(p));
  for (const b of D.blog) db.prepare('INSERT INTO blog_posts VALUES (?,?,?,?)').run(b.slug, b.title, b.date, J(b));
  for (const r of D.defaultReviews) addReview(r);
  for (const o of D.defaultOrders) addOrder(o, 1);
  db.exec('COMMIT');
}

function addReview(r) {
  db.prepare('INSERT INTO reviews VALUES (?,?,?,?,?,?)').run(r.id, r.product_slug, r.name, r.rating, r.comment, r.date);
}
function addOrder(o, demo = 0, userId = null) {
  db.prepare('INSERT INTO orders VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)').run(o.order_code, o.created_at, o.status, o.status_step,
    JSON.stringify(o.customer), o.payment_method, JSON.stringify(o.items), o.subtotal, o.shipping, o.discount, o.voucher ?? null, o.total, demo, userId);
}
function addContact(c) {
  db.prepare('INSERT INTO contacts VALUES (?,?,?,?,?,?,?)').run(c.id, c.name, c.phone ?? null, c.email ?? null, c.subject ?? null, c.message, c.created_at);
}

// Cùng hình dạng với assets/js/data.js. Chỉ đơn demo được công khai; đơn thật không bao giờ ra ngoài.
function buildData() {
  const all = (sql) => db.prepare(sql).all();
  const obj = (rows, k, v) => Object.fromEntries(rows.map((r) => [r[k], r[v]]));
  return {
    site: Object.fromEntries(all('SELECT * FROM settings').map((r) => [r.key, JSON.parse(r.value)])),
    categories: obj(all('SELECT * FROM categories'), 'slug', 'name'),
    regions: obj(all('SELECT * FROM regions'), 'slug', 'name'),
    vouchers: Object.fromEntries(all('SELECT * FROM vouchers').map((v) => [v.code, v])),
    products: all('SELECT data FROM products ORDER BY id').map((r) => JSON.parse(r.data)),
    blog: all('SELECT data FROM blog_posts ORDER BY date DESC').map((r) => JSON.parse(r.data)),
    defaultReviews: all('SELECT * FROM reviews ORDER BY date DESC, rowid DESC'),
    defaultOrders: all('SELECT * FROM orders WHERE is_demo = 1').map(({ is_demo, user_id, ...o }) =>
      ({ ...o, customer: JSON.parse(o.customer), items: JSON.parse(o.items) }))
  };
}

seed();
module.exports = { db, addReview, addOrder, addContact, buildData };
