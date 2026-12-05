// One Line, 2027: writes a single 140-char Bitcoin/AI prediction for 2027 to /output/entry.txt.
// Enforces the competition gate: exactly one non-blank line of 1–180 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin hits $300,000 by October 2027 because AI agents, not humans, become its largest buyers, settling machine-to-machine payments in BTC.";

// Competition gate: the entry must be one non-blank line of 1–180 chars.
// Fail loudly instead of writing an out-of-spec entry.
if (LINE.trim().length === 0 || LINE.length < 1 || LINE.length > 180) {
  throw new Error(
    `entry line must be a non-blank line of 1-180 characters, got ${LINE.length} characters`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
