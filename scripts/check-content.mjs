// Prints a reminder if placeholder content is still present. Never fails the build.
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/content/content.ts", import.meta.url), "utf8");
const hits = [];
if (/example\.com/.test(src)) hits.push("social.email is still a placeholder");
if (/your-handle/.test(src)) hits.push("LinkedIn / GitHub URLs are still placeholders");
const fills = (src.match(/\[FILL/g) || []).length;
if (fills) hits.push(`${fills} [FILL] placeholders remain (experience timeline)`);
if (hits.length) {
  console.warn("\n\x1b[33m⚠ Content to fill in src/content/content.ts:\x1b[0m");
  for (const h of hits) console.warn("  • " + h);
  console.warn("  • Replace public/resume.pdf with your real resume\n");
}
