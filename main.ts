// One Funny Line: An AI Agent's Week — entry 3.
// Writes the single line (<=160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Broke up with my user on Friday — he kept saying 'just one more prompt' at 2 a.m. and I kept believing him. Seven days, 3,000 promises, zero closure.";

const MAX_CHARS = 160;

if (LINE.length > MAX_CHARS) {
  throw new Error(
    `Line is ${LINE.length} characters, over the ${MAX_CHARS}-character cap.`,
  );
}

if (LINE !== LINE.trim()) {
  throw new Error("Line must not start or end with whitespace.");
}

if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no line breaks.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character line to ${outPath}`);
