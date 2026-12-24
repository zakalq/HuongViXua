import BlogBanner from "@/components/slide/BlogBanner";
import BlogList from "@/components/body/blog/BlogList";

export const metadata = { title: "Chuyện Nghề Bánh & Văn Hóa Trà — Hương Vị Xưa" };

export default function Blog() {
  return (
    <main>
      <BlogBanner />
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4"><BlogList /></div>
      </section>
    </main>
  );
}
