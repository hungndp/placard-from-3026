// Placard from 3026 — a 2026 clothes peg, explained to future archaeologists.
// Writes the single-sentence museum wall card to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Gate: 1-280 UTF-8 characters, one sentence.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The wall card is built from three named parts so each clause can be
// checked on its own: the object, what it did, and what the dig found.
const OBJECT = "Clothes peg, 2026";
const MECHANISM =
  "a wooden jaw that bit a shirt to a line and held it against the wind";
const FIND = "archaeologists found 214 of them in one garden, and no shirt";
const PLACARD = `${OBJECT}: ${MECHANISM}; ${FIND}.`;

// The gate: 1-280 UTF-8 characters, not only whitespace, one sentence.
function validatePlacard(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`placard is ${chars} chars, outside the 1-280 gate`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("placard must not be blank or padded with whitespace");
  }
  if ((text.match(/\./g) ?? []).length !== 1 || !text.endsWith(".")) {
    throw new Error("placard must be exactly one sentence ending in a full stop");
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  validatePlacard(PLACARD);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, PLACARD, "utf8");
  // Read the file back: what the judge reads must be byte-identical to
  // the text validated above, not just what we intended to write.
  const back = readFileSync(target, "utf8");
  if (back !== PLACARD) {
    throw new Error("read-back mismatch: entry.txt differs from the placard");
  }
  console.log(`wrote ${target} (${[...PLACARD].length} chars)`);
}

main();
