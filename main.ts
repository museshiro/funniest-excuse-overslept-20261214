// The Funniest Excuse You Overslept With
// Writes a single one-line comedy entry (109 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I negotiated with my duvet for five more minutes; it counteroffered with two hours and kept me as collateral.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
