import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, one very familiar escalation.
const LINE =
  "ERROR 429 Too Many Requests: You missed one call from Mom, triggering seventeen follow-ups and a wellness check from your aunt.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Count Unicode code points, matching the 1-180 character gate for UTF-8 text.
const charCount = [...LINE].length;
const wordCount = LINE.trim().split(/\s+/).filter(Boolean).length;
// Exactly one sentence: a single terminal period and no embedded line breaks.
const sentenceEndings = LINE.match(/[.!?]/g)?.length ?? 0;
const isSingleLine = !/[\r\n]/.test(LINE);

if (
  charCount < 1 ||
  charCount > 180 ||
  wordCount > 25 ||
  sentenceEndings !== 1 ||
  !LINE.endsWith(".") ||
  !isSingleLine
) {
  console.error(
    `Entry failed self-check: ${charCount} characters, ${wordCount} words, ${sentenceEndings} sentence endings.`,
  );
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${LINE}\n`, "utf8");
console.log(`Wrote entry.txt (${charCount} characters, ${wordCount} words).`);
