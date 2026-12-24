"use client";
import Link from "next/link";
import ProductCard from "../../shared/ProductCard";
import { useShop } from "../../shared/shop";
import { formatDateVi } from "../../../lib/format";

export default function Article({ slug }) {
  const { data } = useShop();
  const post = data.blog.find((p) => p.slug === slug) || data.blog[0];
  if (!post) return <main className="py-16 text-center text-ink-muted">Chưa có bài viết nào.</main>;
  const related = (post.related_products || []).map((s) => data.products.find((p) => p.slug === s)).filter(Boolean);

  return (
    <main>
      <section className="py-4 bg-cream-soft border-b border-crimson/10">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-xs flex items-center gap-2 text-ink-muted">
            <Link href="/" className="text-crimson hover:underline">Trang chủ</Link><span>/</span>
            <Link href="/blog" className="text-crimson hover:underline">Chuyện Nghề</Link><span>/</span>
            <span className="text-ink font-medium">{post.category}</span>
          </nav>
        </div>
      </section>
      <article className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 rounded-full bg-crimson text-white text-xs font-semibold mb-4">{post.category}</span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-crimson leading-tight mb-4">{post.title}</h1>
            <div className="flex flex-wrap gap-4 text-xs text-ink-muted pb-5 mb-6 border-b border-crimson/15">
              <span><i className="fa-regular fa-circle-user text-crimson mr-1" />{post.author}</span>
              <span><i className="fa-regular fa-calendar text-crimson mr-1" />{formatDateVi(post.date)}</span>
              <span><i className="fa-regular fa-clock text-crimson mr-1" />{post.read_time}</span>
            </div>
            <img src={post.image} alt={post.title} className="w-full max-h-[440px] object-cover rounded-3xl shadow-md mb-6" />
            <p className="text-base font-medium text-ink leading-relaxed mb-6">{post.excerpt}</p>
            <div className="space-y-4 text-sm text-ink-muted leading-loose">
              {post.content.map((para, i) => <p key={i}>{para}</p>)}
            </div>
            <div className="mt-10 pt-6 border-t border-crimson/15 flex flex-wrap justify-between items-center gap-3">
              <Link href="/blog" className="px-5 py-2.5 rounded-full border border-crimson text-crimson text-xs font-semibold hover:bg-crimson hover:text-white transition"><i className="fa-solid fa-arrow-left mr-1.5" />Quay lại Chuyện Nghề</Link>
              <Link href="/gift-box" className="px-5 py-2.5 rounded-full bg-crimson text-white text-xs font-semibold hover:bg-crimson-dark transition"><i className="fa-solid fa-gift mr-1.5" />Tự thiết kế hộp quà di sản</Link>
            </div>
          </div>
          {related.length > 0 && (
            <div className="mt-16 pt-12 border-t border-crimson/15">
              <h3 className="font-serif text-3xl font-bold text-crimson text-center mb-8">Thức Bánh Được Nhắc Tới Trong Bài</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
            </div>
          )}
        </div>
      </article>
    </main>
  );
}
