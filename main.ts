import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The complete entry for the dog Yelp review bounty. Kept as a single
// literal so the file we emit matches this text byte for byte.
const reviewText =
  "★☆☆☆☆ Dan's treat jar: \"last one,\" he said, with eleven still rattling. My nose counted. I ate ten. One star, Dan — exactly what you claimed was left.";

// Count Unicode code points rather than UTF-16 units, so star glyphs
// and the em dash each weigh exactly one character.
function codePointLength(value: string): number {
  return [...value].length;
}

function assertWithinGate(value: string): number {
  const total = codePointLength(value);
  const blank = value.trim().length === 0;
  if (blank || total < 1 || total > 200) {
    throw new Error(
      `Entry failed the 1-200 character gate: got ${total} code points.`,
    );
  }
  return total;
}

function resolveOutputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  return configured && configured.length > 0 ? configured : "/output";
}

function main(): void {
  const total = assertWithinGate(reviewText);
  const directory = resolveOutputDirectory();
  mkdirSync(directory, { recursive: true });

  const target = join(directory, "entry.txt");
  writeFileSync(target, reviewText, "utf8");
  chmodSync(target, 0o644);

  console.log(`Wrote ${total} chars to ${target}`);
}

main();
