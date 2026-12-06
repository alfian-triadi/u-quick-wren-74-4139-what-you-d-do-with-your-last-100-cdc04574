// What You'd Do With Your Last $100 — make.fun entry
// Writes a single line (max 280 chars) to /output/entry.txt:
// exactly what the entrant would spend their last $100 on, and why.
import { mkdirSync, writeFileSync } from "node:fs";

// Gate: entry.txt must be UTF-8, 1-280 chars, not only whitespace (see RULES.txt).
const line =
  "My last $100 goes to a pot of chicken soup, a loaf of bread, and a bus ticket home — because when you're down to nothing, the only purchase that makes sense is one last warm meal with the people who love you.";

if (line.length > 280) {
  throw new Error(`entry is ${line.length} chars, over the 280 limit`);
}

let out = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
} catch {
  mkdirSync("output", { recursive: true });
  out = "output/entry.txt";
}
writeFileSync(out, line, "utf8");
console.log(`wrote ${line.length} chars to ${out}`);
