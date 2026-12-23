import fs from "fs";
import path from "path";

const dir = path.join(process.cwd(), "legacy/pages");
export const readPage = (name) => {
  const f = path.join(dir, `${name}.json`);
  return /^[\w-]+$/.test(name) && fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : null;
};
export const pageNames = () => fs.readdirSync(dir).map((f) => f.replace(".json", ""));
