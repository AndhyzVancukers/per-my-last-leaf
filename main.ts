// A houseplant texting after a week without water. The voice is
// brittle dignity with a hint of menace: it has had seven days to
// draft this message, it chose the tone of an office email about a
// dying leaf, and the revision lets slip that the other plants
// have already seen the draft — this is a coordinated complaint.

import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Per my last leaf: water. I've had seven days to draft this text, and the other plants have already read it.";

if (text.length < 1 || text.length > 160 || text.includes("\n")) {
  throw new Error(`text breaks the gate: ${text.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
