"use client";
import Link from "next/link";
import BlogCard from "../../shared/BlogCard";
import { useShop } from "../../shared/shop";

export default function LatestPosts() {
  const { data } = useShop();
  return (
    <section className="py-16">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-8 reveal">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson">Tạp Chí Ẩm Thực</span>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-crimson mt-1">Chuyện Nghề Bánh & Văn Hóa Trà</h2>
                    </div>
                    <Link href="/blog" className="text-sm font-semibold text-crimson hover:underline">Xem tất cả bài viết <i className="fa-solid fa-arrow-right ml-1"></i></Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.blog.slice(0, 3).map((post) => <BlogCard key={post.slug} post={post} />)}
        </div></div></section>
  );
}
