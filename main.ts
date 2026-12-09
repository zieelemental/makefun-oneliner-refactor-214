import { mkdirSync, writeFileSync } from "node:fs";

// The joke, in commit voice: a "small refactor" — one renamed variable —
// that quietly turned out to live in 214 files. Deadpan understatement
// against absurd scale, closed with a sign-off that admits nothing.
// One line, 83 characters, inside the 1–140 gate.
//
// Deterministic: the same literal is written on every run, no network,
// no reads outside this repository, no clock or randomness.
const LINE =
  "small refactor: renamed one variable, it lived in 214 files, we don't talk about it";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");
