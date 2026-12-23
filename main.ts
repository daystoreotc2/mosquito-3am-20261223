// u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46:
// "The Mosquito That Found You at 3 A.M.: One Line".
//
// The entry is one line about the mosquito that finds you at 3 a.m.
// The twist: she never even bites — she just tunes her wings by your
// ear and lets your own slapping hand do all the violence. Anyone who
// has punched their own pillow at 3 a.m. knows this heist by heart.
//
// The program writes that line to the grader's output directory as
// entry.txt and also prints it to stdout. No network, no randomness,
// Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "She didn't bite me at 3 a.m.; she just tuned her wings by my ear and let my own hand do the violence.";

// Guard: one-line gates reject overlong entries, so fail loudly here
// rather than shipping an invalid entry.
if (TEXT.length > 120) {
  throw new Error(`entry is ${TEXT.length} chars, over the 120 limit`);
}
if (TEXT.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
