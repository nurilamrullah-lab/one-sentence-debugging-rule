// The One-Sentence Debugging Rule — make.fun entry.
// Writes one debugging rule (1-200 UTF-8 chars) to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "If it works on your machine and fails in CI, diff the environments first — versions, env vars, secrets, clocks — before touching a line of code.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function entryPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  const chars = [...RULE].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`rule is ${chars} chars, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  const path = entryPath();
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, RULE, "utf8");
  // Read back what was written and confirm it is exactly the rule.
  const back = readFileSync(path, "utf8");
  if (back !== RULE) {
    throw new Error("entry.txt round trip mismatch");
  }
  console.log(`wrote ${chars} chars to ${path}`);
}

main();
