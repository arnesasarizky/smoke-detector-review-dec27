// Eleven Minutes of Charcoal Chicken
// A smoke detector files the restaurant review nobody asked it to write.
// It hung over the grill, it screamed through the whole service, and
// somehow the charcoal still made it to the table on a plate.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★☆☆☆☆ I screamed 11 minutes at charcoal chicken, rice welded to the pan, and a cook fanning me with a dish towel like I was dinner; he served the charcoal anyway.";

// The gate is unforgiving: one line only, between 1 and 180 characters.
// A smoke detector would never break a rule it could scream about, so
// check both limits before anything touches the disk.
function checkGate(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > 180) {
    throw new Error(`review is ${count} chars, gate allows 1-180`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("review must be a single line, no line breaks inside");
  }
  return count;
}

const chars = checkGate(review);
const outDir = existsSync("/output") ? "/output" : join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
console.log(`${chars} chars written to ${join(outDir, "entry.txt")}`);
