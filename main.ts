// Funniest One-Line Programmer Horoscope — make.fun entry.
// Writes one fixed horoscope line to /output/entry.txt (no trailing newline).
// The line was chosen against the judge brief: a real horoscope until the last
// clause, second person, forecast tense, one concrete code-review detail.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Capricorn: this week a senior dev will comment \u2018nit:\u2019 on your pull request, and you will spend two hours fixing a comma.";

// Gate check (same rule as the sealed scorer): 1 to 159 characters, not only
// whitespace. Fail loudly instead of writing an invalid entry.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 159) {
  throw new Error(`entry is ${charCount} chars, outside the 1-159 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: what landed on disk must be byte-identical to LINE.
import { readFileSync } from "node:fs";
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LINE");
}
console.log(`wrote ${charCount} chars to /output/entry.txt (read-back verified)`);
