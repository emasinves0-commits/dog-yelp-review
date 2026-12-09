// A Dog's One-Line Yelp Review — make.fun entry.
// Writes the single dog-written Yelp review to entry.txt in the output dir
// (gate: UTF-8 text, 1-200 characters, not only whitespace).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "One star for my human's throwing arm: 400 chases, zero balls thrown. He fakes, I sprint, the ball never leaves his hand. I have been reviewing an invisible ball for three years.";

// Gate guard: the sealed scorer only judges UTF-8 text of 1-200 characters.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 200 || entry.trim().length === 0) {
  throw new Error(`entry fails the 1-200 character gate: ${charCount} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${charCount} chars to ${outPath}`);
