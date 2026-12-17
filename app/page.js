import { readPage } from "../lib/pages";
import LegacyPage from "./legacy-page";

export const metadata = { title: readPage("index").title };

export default function Home() {
  const p = readPage("index");
  return <LegacyPage body={p.body} script={p.script} />;
}
