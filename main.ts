// The Funniest Gym Excuse — one line, one laugh.
// The program writes a single excuse for skipping the gym today
// to /output/entry.txt, where the house judge reads it head to head.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: all set to go — shoes on, bag packed — until the bed objects.
// The joke turns on the last few words: the bed doesn't just feel
// comfortable, it takes legal action. Cut to one breath: every word
// earns its place, and the payoff lands last, like a real 6am text
// to a trainer.
const LINE =
  "Shoes on, gym bag packed, and then my bed filed for custody of me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate is strict: 1-200 UTF-8 chars, not only whitespace. Fail loudly
// here instead of shipping an entry the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  console.error(`entry.txt would be invalid: ${LINE.length} chars`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
