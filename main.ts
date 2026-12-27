import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ I screamed 11 minutes at charcoal chicken, rice welded to the pan, and a cook fanning me with a dish towel like I was dinner; he served the charcoal anyway.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
