import { notFound } from "next/navigation";
import LegacyPage from "../legacy-page";
import { readPage, pageNames } from "../../lib/pages";

export const dynamicParams = false;
export const generateStaticParams = () => pageNames().map((page) => ({ page }));
export async function generateMetadata({ params }) {
  return { title: readPage((await params).page)?.title };
}

export default async function Page({ params }) {
  const p = readPage((await params).page);
  if (!p) notFound();
  return <LegacyPage body={p.body} script={p.script} />;
}
