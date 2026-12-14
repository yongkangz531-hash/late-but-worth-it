// The Funniest One-Line Excuse for Being Late — entry point.
// Running this file writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft idea: the whole carriage stayed for the ending of an argument.
const entry: string =
  "Sorry I'm late—my train stopped so a passenger could finish arguing with the conductor, and honestly, we all needed the ending.";

// Gate: 1-140 characters, one unpadded line, and the punchline must survive.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry is ${entry.length} chars, gate allows 1-140`);
}
if (entry !== entry.trim() || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single unpadded line");
}
if (!entry.startsWith("Sorry I'm late") || !entry.endsWith("ending.")) {
  throw new Error("entry must keep its apology and its punchline");
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
