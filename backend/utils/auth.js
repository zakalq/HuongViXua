// Mật khẩu: scrypt + salt. Phiên: token ngẫu nhiên trong cookie HttpOnly, DB chỉ lưu bản băm.
const crypto = require("crypto");
const { NguoiDung, Phien } = require("../models/hvx");

const DAY = 864e5, SESSION_DAYS = 7;
const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");

function hashPassword(pw) {
    const salt = crypto.randomBytes(16).toString("hex");
    return `${salt}:${crypto.scryptSync(pw, salt, 64).toString("hex")}`;
}
function checkPassword(pw, stored) {
    const [salt, hash] = stored.split(":");
    const a = crypto.scryptSync(pw, salt, 64), b = Buffer.from(hash, "hex");
    return a.length === b.length && crypto.timingSafeEqual(a, b);
}
async function createSession(userId) {
    await Phien.deleteMany({ expires_at: { $lt: Date.now() } });
    const token = crypto.randomBytes(32).toString("hex");
    await Phien.create({ _id: sha(token), user_id: userId, expires_at: Date.now() + SESSION_DAYS * DAY });
    return token;
}
const cookieOf = (req) => /(?:^|;\s*)hvx_sid=([0-9a-f]{64})/.exec(req.headers.cookie || "")?.[1];
async function currentUser(req) {
    const t = cookieOf(req);
    const s = t && await Phien.findOne({ _id: sha(t), expires_at: { $gt: Date.now() } });
    return s ? NguoiDung.findById(s.user_id).lean() : null;
}
async function destroySession(req) { const t = cookieOf(req); if (t) await Phien.deleteOne({ _id: sha(t) }); }
// shortcut: thêm "Secure" khi chạy HTTPS thật (đặt HVX_SECURE=1).
const sessionCookie = (token, maxAge = SESSION_DAYS * DAY / 1000) =>
    `hvx_sid=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}${process.env.HVX_SECURE ? "; Secure" : ""}`;

module.exports = { hashPassword, checkPassword, createSession, currentUser, destroySession, sessionCookie };
