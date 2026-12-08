import { mkdirSync, writeFileSync } from "node:fs";

// Entry: one formula, written deterministically — same bytes on every run.
// No randomness, no clock, no environment: the output is fixed by the text.
const TEXT = [
  "0-2s HOOK: face close-up, on-screen 'Nobody tells you this', open loop 'until the last 3 seconds.'",
  "CAPTIONS: word-by-word, bold sans, bottom third, verbs and numbers yellow for action and proof.",
  "RETENTION: new visual beat every 1s, payoff at 12s, end repeating the hook line.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
