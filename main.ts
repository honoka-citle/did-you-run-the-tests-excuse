// Entry for the make.fun bounty "The Funniest 'Did You Run the Tests?' Excuse".
// Deterministic by construction: the only input is the constant below, and the
// only output is that constant plus one trailing newline in entry.txt, inside
// MAKEFUN_OUTPUT_DIR (or /output when the variable is unset or empty).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I did run the tests - on my machine, in my head, in a dream where they passed, and honestly the confidence was mutual.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  // An empty string counts as unset; only a real path overrides the default.
  return fromEnv !== undefined && fromEnv !== "" ? fromEnv : "/output";
}

function main(): void {
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), EXCUSE + "\n", "utf8");
}

main();
