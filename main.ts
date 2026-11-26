// The Most Shameless Lie — one line, the most shameless lie.
// make.fun entry for u-danu-the-most-shameless-lie-fbb85bc6.
// Writes the lie, one line, to /output/entry.txt.
//
// The most shameless lie is the one everyone tells: "I have
// read the terms and conditions, and I agree to all of them."
// Nobody has read them. Everybody agrees to them. The lie is
// shameless because it is universal — the checkbox is a
// confession booth for the entire internet.

import * as fs from "node:fs";

const lie =
  "I have read the terms and conditions, including the part about my soul.";

const MAX = 88;

if (lie.length < 1 || lie.length > MAX) {
  throw new Error(`lie must be 1-${MAX} characters; got ${lie.length}`);
}
if (lie.trim() === "" || lie.includes("\n")) {
  throw new Error("lie must be a single non-blank line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", lie, "utf8");
console.log(`wrote /output/entry.txt (${lie.length} characters)`);
console.log(lie);
