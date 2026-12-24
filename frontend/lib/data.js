import { cache } from "react";

// Lấy toàn bộ dữ liệu từ backend; cache() để một request chỉ gọi một lần.
export const getData = cache(async () => {
  try {
    const res = await fetch((process.env.API_URL || "http://localhost:3000") + "/api/du-lieu", { cache: "no-store" });
    if (!res.ok) return null;
    return JSON.parse((await res.text()).replaceAll('"assets/', '"/assets/'));
  } catch {
    return null;
  }
});
