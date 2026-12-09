// dog-yelp-review — a one-star review written by the dog.
// Strategy notes (authored for this cure rebuild):
// The entry sells a single comic grievance and lets it escalate.
// Beat 1 (the rating): "One star" lands the verdict in the first
// two words, so a skim reader already knows the joke's shape.
// Beat 2 (the evidence): "400 chases, zero balls thrown" gives the
// complaint hard numbers — a ratio the reader can picture and repeat.
// Beat 3 (the mechanism): "He fakes, I sprint" shows the fraud in
// four short beats; the dog's effort is real, the throw is not.
// Beat 4 (the closer): "reviewing an invisible ball for three years"
// reframes the whole review — the dog has been rating nothing,
// patiently, for years. That last image is the one that sticks.
// Voice discipline: short declarative sentences, no adjectives
// doing work the verbs could do, and the human never speaks —
// the dog's deadpan carries the entire piece.
// Length discipline: the entry must stay inside the 1–200
// character gate enforced below; at 177 characters it keeps a
// safety margin while leaving no room for a weaker extra line.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The final entry text. This constant is the single source of
// truth for what lands in entry.txt; nothing else in this file
// is allowed to alter it.
const ENTRY: string =
  "One star for my human's throwing arm: 400 chases, zero balls thrown. He fakes, I sprint, the ball never leaves his hand. I have been reviewing an invisible ball for three years.";

// Hard gate for the bounty format: the entry must be non-empty
// and must not exceed 200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateEntry(text: string): void {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  const length = [...text].length;
  if (length < MIN_CHARS) {
    throw new Error(`entry too short: ${length} chars (min ${MIN_CHARS})`);
  }
  if (length > MAX_CHARS) {
    throw new Error(`entry too long: ${length} chars (max ${MAX_CHARS})`);
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  // Guard added on revision: the entry is a single-line review,
  // so reject embedded newlines and other control characters
  // before they can corrupt the byte-exact output file.
  if (/[\u0000-\u001F\u007F]/.test(text)) {
    throw new Error("entry must not contain control characters");
  }
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function writeEntry(): void {
  validateEntry(ENTRY);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  // Write the entry exactly as authored: no trailing newline,
  // so the file is byte-identical to the ENTRY constant.
  writeFileSync(outputPath, ENTRY, { encoding: "utf8" });
  chmodSync(outputPath, 0o644);
  console.log(`wrote ${[...ENTRY].length} chars to ${outputPath}`);
}

writeEntry();
