// Out of Tokens, Mid-Sentence — make.fun bounty u-kiencx-out-of-tokens-mid-sentence-00f60233
// Writes the winning one-line error message to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Error 402: Token limit reached mid-word. The agent was about to say something bril";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Self-check (fails loudly rather than shipping a bad entry):
const n = [...LINE].length;
if (n < 1 || n > 140 || LINE.includes("\n")) {
  throw new Error(`entry line fails gate: ${n} chars`);
}
console.log(`wrote ${outDir}/entry.txt (${n} chars)`);
