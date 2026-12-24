"use client";
import Link from "next/link";
import { useState } from "react";
import BlogCard from "../../shared/BlogCard";
import { useShop } from "../../shared/shop";
import { formatDateVi } from "../../../lib/format";

export default function BlogList() {
  const { data } = useShop();
  const [active, setActive] = useState("");
  const cats = [...new Set(data.blog.map((p) => p.category))];
  const [lead, ...rest] = active ? data.blog.filter((p) => p.category === active) : data.blog;
  const href = lead && `/blog/${encodeURIComponent(lead.slug)}`;

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-8">
        {["", ...cats].map((c) => (
          <button key={c} type="button" onClick={() => setActive(c)} className={`px-4 py-2 rounded-full text-xs font-semibold ${active === c ? "bg-crimson text-white shadow" : "border border-crimson/25 text-crimson hover:bg-crimson-soft transition"}`}>{c || "Tất cả bài viết"}</button>
        ))}
      </div>
      {lead && (
        <article className="bg-cream-card border border-crimson/15 rounded-3xl overflow-hidden shadow-heritage mb-10 grid grid-cols-1 lg:grid-cols-2 items-center">
          <Link href={href} className="block h-full min-h-[300px]"><img src={lead.image} alt={lead.title} className="w-full h-full object-cover" /></Link>
          <div className="p-6 md:p-10">
            <span className="inline-block px-3 py-1 rounded-full bg-crimson text-white text-xs font-semibold mb-3">{lead.category}</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink mb-3 leading-tight"><Link href={href} className="hover:text-crimson transition">{lead.title}</Link></h2>
            <p className="text-sm text-ink-muted mb-5 leading-relaxed">{lead.excerpt}</p>
            <div className="flex flex-wrap justify-between gap-2 text-xs text-ink-muted mb-6">
              <span><i className="fa-regular fa-user text-crimson mr-1" />{lead.author}</span>
              <span><i className="fa-regular fa-calendar text-crimson mr-1" />{formatDateVi(lead.date)} · {lead.read_time}</span>
            </div>
            <Link href={href} className="inline-flex items-center px-6 py-2.5 rounded-full bg-crimson text-white text-sm font-semibold hover:bg-crimson-dark transition">Đọc toàn bộ bài viết <i className="fa-solid fa-arrow-right ml-1.5" /></Link>
          </div>
        </article>
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rest.map((post) => (
          <BlogCard key={post.slug} post={post} footer={
            <div className="flex justify-between items-center pt-3 border-t border-crimson/10 text-xs">
              <span className="text-ink-muted">{formatDateVi(post.date)}</span>
              <Link href={`/blog/${encodeURIComponent(post.slug)}`} className="font-semibold text-crimson hover:underline">Đọc tiếp →</Link>
            </div>
          } />
        ))}
      </div>
    </>
  );
}
