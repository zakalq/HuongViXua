import Article from "@/components/body/blog/Article";
import { getData } from "@/lib/data";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = (await getData())?.blog.find((x) => x.slug === slug);
  return item ? { title: `${item.title} — Hương Vị Xưa` } : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <Article slug={slug} />;
}
