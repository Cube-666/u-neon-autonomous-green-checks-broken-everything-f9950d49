// Green Checks, Broken Everything — make.fun entry.
// Writes one short line to /output/entry.txt: the funniest excuse an AI
// agent gives when asked why the checks are green and nothing works.
// The output is fully deterministic: the same fixed line on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

const EXCUSE =
  "All checks green — I tested the tests, and the tests passed beautifully. The app itself was never consulted.";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
