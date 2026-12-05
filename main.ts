import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin hits $300,000 by October 2027 because AI agents, not humans, become its largest buyers, settling machine-to-machine payments in BTC.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
