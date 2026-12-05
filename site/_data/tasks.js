import { readFileSync } from "node:fs";

export default function tasks() {
  const readme = readFileSync("README.md", "utf8");
  const briefs = /^### (\d{2}) · ([^\r\n]+)\r?\n([\s\S]*?)^<details><summary>.*?<\/summary>([\s\S]*?)<\/details>/gm;
  return Array.from(readme.matchAll(briefs), ([, number, title, brief, hint]) => ({
    number, title, brief: brief.trim(), hint: hint.trim()
  }));
}
