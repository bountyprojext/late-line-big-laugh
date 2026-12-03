// Late Line, Big Laugh — make.fun entry
// Writes one short, funny excuse for being late to work to /output/entry.txt.
// Deterministic, self-contained, no network, no environment reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I was stuck behind a funeral procession for a traffic cone, and out of respect I couldn't overtake.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
