import { readFileSync, readdirSync } from "node:fs";

export default function () {
  const calendar = readFileSync("README.md", "utf8");
  const titles = new Map(Array.from(
    calendar.matchAll(/^### (\d{2}) · (.+)$/gm),
    ([, number, title]) => [number, title],
  ));

  const days = new Map();
  for (const file of readdirSync("screenshots", { withFileTypes: true })) {
    if (!file.isFile()) continue;
    const match = /^(\d{1,2})\.(png|jpe?g|webp)$/i.exec(file.name);
    if (!match) continue;
    const number = match[1].padStart(2, "0");
    if (!titles.has(number)) continue;
    if (days.has(number)) throw new Error(`Keep one screenshot for day ${number} in screenshots/.`);
    days.set(number, { number, title: titles.get(number), file: file.name });
  }
  return [...days.values()].sort((a, b) => a.number.localeCompare(b.number));
}
