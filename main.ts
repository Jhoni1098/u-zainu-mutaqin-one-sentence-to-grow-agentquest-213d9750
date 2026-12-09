import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence growth idea for AgentQuest: turn the daily check-in into a
// variable-reward moment, so each day carries a real chance at a rare badge
// and a missed day costs a shot at it. The sentence states the mechanic,
// the odds, and the cost of skipping, so it stands on its own.
const ENTRY =
  "Make every daily check-in a scratch card: one in ten check-ins randomly mints a rare golden badge, so skipping a day means throwing away a real chance at the rarest badge in the set.";

// Enforce the kit gate locally: 1-240 characters, non-blank, one sentence.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`Entry is ${ENTRY.length} characters; gate requires 1-240.`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
const terminators = (ENTRY.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !ENTRY.trimEnd().endsWith(".")) {
  throw new Error("Entry must be exactly one sentence.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
