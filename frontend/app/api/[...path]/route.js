export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const API = process.env.API_URL || "http://localhost:3000";
// Chỉ mở các endpoint của web; CRUD sản phẩm/danh mục/thương hiệu chỉ gọi thẳng backend (Postman).
const OPEN = /^\/api\/(du-lieu|me|track|my-orders|register|login|logout|orders|reviews|contacts)$/;

// Chuyển nguyên request sang backend Express (kèm cookie và Set-Cookie) để trình duyệt vẫn gọi cùng một origin.
async function proxy(req) {
  const url = new URL(req.url);
  const post = req.method === "POST";
  if (!OPEN.test(url.pathname)) return Response.json({ error: "Not found" }, { status: 404 });
  // Chỉ nhận JSON: chặn CSRF (form chéo-trang không gửi được application/json).
  if (post && !/^application\/json/.test(req.headers.get("content-type") || ""))
    return Response.json({ error: "JSON only" }, { status: 415 });
  try {
    const r = await fetch(API + url.pathname + url.search, {
      method: req.method,
      headers: {
        "Content-Type": "application/json",
        cookie: req.headers.get("cookie") || "",
        "x-forwarded-for": (req.headers.get("x-forwarded-for") || "local").split(",")[0].trim(),
      },
      body: post ? await req.text() : undefined,
      cache: "no-store",
    });
    const headers = new Headers({ "Content-Type": "application/json", "Cache-Control": "no-store" });
    const cookie = r.headers.get("set-cookie");
    if (cookie) headers.set("Set-Cookie", cookie);
    return new Response(await r.text(), { status: r.status, headers });
  } catch {
    return Response.json({ error: "Backend không phản hồi." }, { status: 502 });
  }
}
export const GET = proxy;
export const POST = proxy;
