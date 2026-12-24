import ProductDetail from "@/components/body/product/ProductDetail";
import { getData } from "@/lib/data";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = (await getData())?.products.find((x) => x.slug === slug);
  return item ? { title: `${item.name} — Hương Vị Xưa` } : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <ProductDetail key={slug} slug={slug} />;
}
