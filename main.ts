import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tournament winner (32 candidates, single elimination) — see
// ../late-excuse-01-candidates.md for the full bracket.
const LINE =
  "Sorry I'm late to my promotion review, my elevator stopped on floor 13, opened onto a meeting from 1987, and the 6 people inside asked me to take the minutes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer only accepts 1–199 chars of UTF-8 text in
// exactly one sentence. Fail loudly here rather than ship a gate-failing file.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry is ${LINE.length} chars, outside the 1–199 gate`);
}
if ((LINE.match(/\./g) ?? []).length !== 1 || LINE.trim() !== LINE) {
  throw new Error("entry must be exactly one sentence with no stray whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf8", flag: "w" });
