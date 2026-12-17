import dbmod from "../../../../db/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Dữ liệu lấy từ DB, giống /assets/js/data.js của server cũ.
export const GET = () =>
  new Response("window.HVX_DATA = " + JSON.stringify(dbmod.buildData()) + ";", {
    headers: { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-cache" },
  });
