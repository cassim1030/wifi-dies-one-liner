import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
// Wi-Fi Dies, One Sentence: The Funny Backup Plan
// Gate: entry.txt UTF-8, 1-240 chars, not only whitespace.
const ENTRY =
  "When the Wi-Fi dies, I stick username labels on my family, run our group chat out loud in the kitchen, and make everyone draw their emoji reactions on paper.";
const MIN_CHARS = 1;
const MAX_CHARS = 240;
function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
}
function validateEntry(text: string): void {
  if (!text.trim()) throw new Error("entry is only whitespace");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`entry length ${text.length} outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
}
function main(): void {
  validateEntry(ENTRY);
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
  console.log(`entry.txt written: ${ENTRY.length} chars`);
}
main();
