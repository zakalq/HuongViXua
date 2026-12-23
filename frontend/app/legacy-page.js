"use client";
import { useEffect } from "react";

const load = (src, code) =>
  new Promise((ok) => {
    const s = document.createElement("script");
    if (src) { s.src = src; s.onload = ok; } else { s.text = code; }
    s.dataset.legacy = "1";
    document.body.appendChild(s);
    if (!src) ok();
  });

// Trang cũ dựng bằng JS thuần (header/footer/giỏ hàng chèn vào DOM), nên chạy lại script cũ sau khi HTML đã có.
export default function LegacyPage({ body, script }) {
  useEffect(() => {
    let off = false;
    (async () => {
      await load("/assets/js/data.js");
      await load("/assets/js/app.js");
      if (off) return; // strict mode: effect chạy 2 lần, chỉ lần cuối thật sự khởi tạo
      await load(null, script);
      document.dispatchEvent(new Event("DOMContentLoaded"));
    })();
    return () => { off = true; document.querySelectorAll("script[data-legacy]").forEach((s) => s.remove()); };
  }, [script]);
  return <div dangerouslySetInnerHTML={{ __html: body }} />;
}
