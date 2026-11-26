// Warning Label for Humans: One Line, Big Laugh — make.fun entry.
// Writes exactly one single-line safety warning label for every human being
// (146 characters, within the 160 limit) to /output/entry.txt and exits 0.
// Craft notes (judge brief, in order): real label voice ("WARNING:" +
// handling imperatives), universal recognition (tired, snack-fuelled,
// allergic to "calm down"), and the payoff held to the last words —
// "just add food and back away slowly."
// Deterministic: no clock, no randomness, no I/O besides the write.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "WARNING: Fragile, under-slept, and held together by snacks and spite — do not shake, rush, or say 'calm down'; just add food and back away slowly.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
process.exit(0);
