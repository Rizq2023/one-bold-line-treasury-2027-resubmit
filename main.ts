// One bold prediction for crypto and AI in 2027.
// The program is deliberately deterministic: the same line every run,
// written to the single file the grader reads.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const prediction =
  "On 9 September 2027, a top-five crypto exchange will halt withdrawals for 11 hours after its AI risk engine mistakes its own $480 million treasury wallet for a leveraged whale and liquidates it.";

const outputPath = "/output/entry.txt";

// Gate guard: the entry must be 1-200 characters and not only whitespace,
// on a single line, before anything is written.
const trimmed = prediction.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`prediction length ${trimmed.length} outside 1-200 gate`);
}
if (trimmed !== prediction || /[\r\n]/.test(prediction)) {
  throw new Error("prediction must be one line without surrounding whitespace");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, prediction + "\n", "utf8");

// Read-back check: what landed on disk must be exactly the line above,
// so a partial or altered write fails loudly instead of being judged.
const written = readFileSync(outputPath, "utf8");
if (written !== prediction + "\n") {
  throw new Error("read-back mismatch: output file does not hold the prediction");
}
console.log(prediction);
