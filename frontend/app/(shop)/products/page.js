import Catalog from "@/components/body/products/Catalog";

export const metadata = { title: "Tiệm Bánh Cổ Truyền — Hương Vị Xưa" };

export default async function Products({ searchParams }) {
  const p = await searchParams;
  const text = (k) => (typeof p[k] === "string" ? p[k] : "");
  const initial = { q: text("q"), category: text("category"), region: text("region"), occasion: text("occasion"), priceMax: Number(text("price_max")) || 0 };
  // key: đổi link lọc thì dựng lại danh sách
  return <Catalog key={JSON.stringify(p)} initial={initial} initialSort={text("sort")} />;
}
