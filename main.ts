// A Dog's One-Line Yelp Review — make.fun entry.
// Writes the single dog-written Yelp review to /output/entry.txt (gate: UTF-8, 1-200 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "One star for my human's throwing arm: 400 chases, zero balls thrown. He fakes, I sprint, the ball never leaves his hand. I have been reviewing an invisible ball for three years.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
