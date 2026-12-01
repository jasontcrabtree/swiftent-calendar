import { readFileSync } from "node:fs";

export default function tasks() {
  const readme = readFileSync("README.md", "utf8");
  const briefs = /^### (\d{2}) · ([^\r\n]+)\r?\n([\s\S]*?)^<details>/gm;
  return Array.from(readme.matchAll(briefs), ([, number, title, brief]) => ({
    number, title, brief: brief.trim()
  }));
}
