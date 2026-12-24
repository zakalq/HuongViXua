import Link from "next/link";

export default function BlogCard({ post, footer }) {
  const href = `/blog/${encodeURIComponent(post.slug)}`;
  return (
    <article className="group bg-cream-card border border-crimson/15 rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-heritage-hover transition">
      <Link href={href} className="block aspect-[16/10] overflow-hidden">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between text-xs text-ink-muted mb-2">
          <span className="text-crimson font-semibold">{post.category}</span>
          <span>{post.read_time}</span>
        </div>
        <h3 className="font-serif text-2xl font-bold text-ink mb-2 leading-snug"><Link href={href} className="hover:text-crimson transition">{post.title}</Link></h3>
        <p className="text-xs text-ink-muted flex-1 mb-4 leading-relaxed">{post.excerpt}</p>
        {footer || <Link href={href} className="text-xs font-semibold text-crimson hover:underline">Đọc tiếp <i className="fa-solid fa-arrow-right ml-1" /></Link>}
      </div>
    </article>
  );
}
