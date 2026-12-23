export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Toàn bộ dữ liệu lấy từ backend MongoDB (GET /api/du-lieu).
export const GET = async () => {
  try {
    const r = await fetch((process.env.API_URL || "http://localhost:3000") + "/api/du-lieu", { cache: "no-store" });
    if (!r.ok) throw new Error("backend " + r.status);
    return new Response("window.HVX_DATA = " + (await r.text()) + ";", {
      headers: { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-cache" },
    });
  } catch (e) {
    return new Response("Backend không phản hồi: " + e.message, { status: 502 });
  }
};
