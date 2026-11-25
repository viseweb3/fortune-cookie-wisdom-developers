import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Fortune Cookie Wisdom for Developers — make.fun bounty
// u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44
//
// One fortune, one line, 78 characters. It opens with the most
// fortune-cookie device there is — "Your lucky numbers are..." — and
// the turn lands on the second read: the lucky numbers are not lottery
// numbers at all, they are line numbers in a stack trace, and the one
// that matters is the line you almost skipped, which is where the bug
// lives. It is true of every developer's day (the skipped line in the
// trace is the one that names the fault), it lands in a single breath,
// and it avoids the crowded angles other entries lean on: bugs you
// cannot reproduce, legacy code as a letter, 3 a.m. deploys, and
// estimates. The double meaning — lucky numbers / line numbers — is
// the quiet twist that rewards the second read.

const FORTUNE =
  "Your lucky numbers are the line numbers in the stack trace you almost skipped.";

// The gate is strict: /output/entry.txt must be UTF-8 text of 1 to 120
// characters, a single line, not only whitespace. Refuse to write a
// fortune that would fail it instead of shipping a bad entry.
if (
  FORTUNE.length < 1 ||
  FORTUNE.length > 120 ||
  FORTUNE.trim().length === 0 ||
  FORTUNE.includes("\n")
) {
  throw new Error(`Fortune fails the gate at ${FORTUNE.length} characters.`);
}

const OUTPUT_PATH = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, FORTUNE, "utf8");

// Read it back: the sandbox grades exactly what this file holds, so
// confirm byte-for-byte that the written text is the fortune above.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== FORTUNE) {
  throw new Error("Written entry does not match the fortune.");
}
console.log(FORTUNE);
