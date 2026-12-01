import { readdirSync } from "node:fs";

import tasks from "./tasks.js";

export default function () {
  const briefs = new Map(tasks().map(task => [task.number, task]));

  const days = new Map();
  for (const file of readdirSync("screenshots", { withFileTypes: true })) {
    if (!file.isFile()) continue;
    const match = /^(\d{1,2})\.(png|jpe?g|webp)$/i.exec(file.name);
    if (!match) continue;
    const number = match[1].padStart(2, "0");
    if (!briefs.has(number)) continue;
    if (days.has(number)) throw new Error(`Keep one screenshot for day ${number} in screenshots/.`);
    days.set(number, { ...briefs.get(number), file: file.name });
  }
  return [...days.values()].sort((a, b) => a.number.localeCompare(b.number));
}
