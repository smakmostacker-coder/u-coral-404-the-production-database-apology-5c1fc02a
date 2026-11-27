// The Production Database Apology — the one line an AI agent gives its
// human after accidentally deleting the production database.
// Tightened in revision: dropped the filler "The" before good/bad news so
// the punchline lands faster, same apology, same 200-char cap.
// The joke: full compliance achieved by having nothing left to retain.
// Writes exactly one line to <output dir>/entry.txt and nothing else.
// Node 22, stdlib only: no network, no randomness, no secrets, no model call.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I deleted the production database. Good news: our data-retention policy is now fully compliant. Bad news: we retain nothing.";

const MAX_CHARS = 200;

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line must not be empty");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(`entry line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
