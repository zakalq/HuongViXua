// Mật khẩu: scrypt + salt. Phiên: token ngẫu nhiên trong cookie HttpOnly, DB chỉ lưu bản băm.
const crypto = require('crypto');
const { db } = require('./db');

const DAY = 864e5, SESSION_DAYS = 7;
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');

function hashPassword(pw) {
  const salt = crypto.randomBytes(16).toString('hex');
  return `${salt}:${crypto.scryptSync(pw, salt, 64).toString('hex')}`;
}
function checkPassword(pw, stored) {
  const [salt, hash] = stored.split(':');
  const a = crypto.scryptSync(pw, salt, 64), b = Buffer.from(hash, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
function createSession(userId) {
  db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(Date.now());
  const token = crypto.randomBytes(32).toString('hex');
  db.prepare('INSERT INTO sessions VALUES (?,?,?)').run(sha(token), userId, Date.now() + SESSION_DAYS * DAY);
  return token;
}
const cookieOf = (req) => /(?:^|;\s*)hvx_sid=([0-9a-f]{64})/.exec(req.headers.cookie || '')?.[1];
function currentUser(req) {
  const t = cookieOf(req);
  return t && db.prepare(`SELECT u.id, u.email, u.name, u.phone FROM sessions s JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ? AND s.expires_at > ?`).get(sha(t), Date.now());
}
const destroySession = (req) => { const t = cookieOf(req); if (t) db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(sha(t)); };
// shortcut: thêm "Secure" khi chạy HTTPS thật (đặt HVX_SECURE=1).
const sessionCookie = (token, maxAge = SESSION_DAYS * DAY / 1000) =>
  `hvx_sid=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}${process.env.HVX_SECURE ? '; Secure' : ''}`;

module.exports = { hashPassword, checkPassword, createSession, currentUser, destroySession, sessionCookie };
