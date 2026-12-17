// Logic API chuyển nguyên từ server.js cũ. Handler nhận (body|query, {req, ip, user}) → { status?, body?, cookie? }.
const { db, addReview, addOrder, addContact } = require('../db/db');
const { priceOrder } = require('../db/pricing');
const auth = require('../db/auth');

const str = (v, max = 2000) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;
const fail = (status, msg) => Object.assign(new Error(msg), { status });

// shortcut: bộ nhớ RAM, mất khi restart.
const fails = new Map();
const tooMany = (ip) => { const f = fails.get(ip); return f && f.reset > Date.now() && f.n >= 10; };
const noteFail = (ip) => { const f = fails.get(ip); fails.set(ip, f && f.reset > Date.now() ? { ...f, n: f.n + 1 } : { n: 1, reset: Date.now() + 9e5 }); };

const publicUser = (u) => ({ id: u.id, email: u.email, name: u.name, phone: u.phone });
const orderOut = (r) => ({ ...r, customer: JSON.parse(r.customer), items: JSON.parse(r.items) });

const post = {
  '/api/register': (b) => {
    const email = String(b.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) throw fail(400, 'Email không hợp lệ.');
    if (!str(b.name, 100)) throw fail(400, 'Vui lòng nhập họ tên.');
    if (typeof b.password !== 'string' || b.password.length < 8 || b.password.length > 200) throw fail(400, 'Mật khẩu cần ít nhất 8 ký tự.');
    if (db.prepare('SELECT 1 FROM users WHERE email = ?').get(email)) throw fail(409, 'Email đã được đăng ký.');
    const id = db.prepare('INSERT INTO users (email, name, phone, password_hash) VALUES (?,?,?,?)')
      .run(email, b.name.trim(), String(b.phone || '').slice(0, 30) || null, auth.hashPassword(b.password)).lastInsertRowid;
    return { status: 201, body: { user: publicUser(db.prepare('SELECT * FROM users WHERE id = ?').get(id)) }, cookie: auth.sessionCookie(auth.createSession(id)) };
  },
  '/api/login': (b, { ip }) => {
    if (tooMany(ip)) throw fail(429, 'Thử sai quá nhiều lần, vui lòng quay lại sau 15 phút.');
    const u = db.prepare('SELECT * FROM users WHERE email = ?').get(String(b.email || '').trim().toLowerCase());
    // Luôn băm một lần dù email không tồn tại để thời gian phản hồi không lộ email nào đã đăng ký.
    const ok = u ? auth.checkPassword(String(b.password || ''), u.password_hash) : (auth.checkPassword('x', auth.hashPassword('y')), false);
    if (!ok) { noteFail(ip); throw fail(401, 'Email hoặc mật khẩu không đúng.'); }
    return { body: { user: publicUser(u) }, cookie: auth.sessionCookie(auth.createSession(u.id)) };
  },
  '/api/logout': (b, { req }) => { auth.destroySession(req); return { body: {}, cookie: auth.sessionCookie('', 0) }; },
  '/api/orders': (b, { user }) => {
    const c = b.customer || {};
    if (!str(c.name, 200) || !/^[0-9\s+\-.]{9,15}$/.test(c.phone || '') || !str(c.address, 500)) throw fail(400, 'Thiếu thông tin người nhận.');
    let priced;
    try { priced = priceOrder(b.lines, b.voucher); } catch (e) { throw fail(400, e.message); }
    const n = db.prepare('SELECT COUNT(*) n FROM orders').get().n;
    let seq = n + 1, code;
    do { code = `HVX-${new Date().getFullYear()}${String(seq++).padStart(4, '0')}`; } while (db.prepare('SELECT 1 FROM orders WHERE order_code = ?').get(code));
    const order = {
      order_code: code, created_at: new Date().toISOString().slice(0, 19).replace('T', ' '), status: 'Đã tiếp nhận đơn', status_step: 1,
      customer: { name: c.name.trim(), phone: c.phone.trim(), email: String(c.email || '').slice(0, 200), address: c.address.trim(), note: String(c.note || '').slice(0, 1000) },
      payment_method: str(b.payment_method, 100) ? b.payment_method : 'COD', ...priced
    };
    addOrder(order, 0, user?.id ?? null);
    return { status: 201, body: { order } };
  },
  '/api/reviews': (b) => {
    if (!str(b.id, 60) || !str(b.name, 100) || !str(b.comment, 2000) || !(b.rating >= 1 && b.rating <= 5)
      || !db.prepare('SELECT 1 FROM products WHERE slug = ?').get(b.product_slug)) throw fail(400, 'invalid');
    addReview(b); return { status: 201, body: {} };
  },
  '/api/contacts': (b) => {
    if (!str(b.id, 60) || !str(b.name, 100) || !str(b.message, 5000)) throw fail(400, 'invalid');
    addContact({ ...b, created_at: String(b.created_at || new Date().toISOString()) }); return { status: 201, body: {} };
  }
};
const get = {
  '/api/me': (q, { user }) => ({ body: { user: user ? publicUser(user) : null } }),
  '/api/track': (q, { user }) => { // chỉ chủ đơn mới tra được từ server; khách vãng lai dùng đơn lưu trong trình duyệt
    const r = user && db.prepare('SELECT * FROM orders WHERE order_code = ? AND user_id = ?').get(q.get('code') || '', user.id);
    return { body: { orders: r ? [(({ is_demo, user_id, ...o }) => orderOut(o))(r)] : [] } };
  },
  '/api/my-orders': (q, { user }) => {
    if (!user) throw fail(401, 'Chưa đăng nhập.');
    return { body: { orders: db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC').all(user.id).map(({ is_demo, user_id, ...o }) => orderOut(o)) } };
  }
};

function json(r) {
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
  if (r.cookie) headers['Set-Cookie'] = r.cookie;
  return new Response(JSON.stringify(r.body ?? {}), { status: r.status || 200, headers });
}

async function handle(request, method) {
  const url = new URL(request.url);
  const table = method === 'GET' ? get : post, fn = table[url.pathname];
  if (!fn) return json({ status: 404, body: { error: 'Not found' } });
  const req = { headers: { cookie: request.headers.get('cookie') || '' } }; // auth.js chỉ đọc headers.cookie
  const ctx = { req, ip: (request.headers.get('x-forwarded-for') || 'local').split(',')[0].trim(), user: auth.currentUser(req) };
  try {
    if (method === 'GET') return json(fn(url.searchParams, ctx));
    // Chỉ nhận JSON: chặn CSRF (không có CORS thì trình duyệt không gửi chéo-trang kiểu này được).
    if (!/^application\/json/.test(request.headers.get('content-type') || '')) return json({ status: 415, body: { error: 'JSON only' } });
    let parsed;
    try { parsed = await request.json(); } catch { return json({ status: 400, body: { error: 'JSON không hợp lệ.' } }); }
    return json(fn(parsed && typeof parsed === 'object' ? parsed : {}, ctx));
  } catch (e) {
    if (!e.status) console.error(e);
    return json({ status: e.status || 500, body: { error: e.status ? e.message : 'Lỗi máy chủ.' } });
  }
}
module.exports = { handle };
