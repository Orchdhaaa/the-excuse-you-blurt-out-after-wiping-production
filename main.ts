import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "The backup exists. It's just also in production. Which I deleted.";
const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(ENTRY);
mkdirSync(OUT_DIR, { recursive: true });
const tmpFile = join(OUT_DIR, `.entry.txt.tmp-${process.pid}`);
writeFileSync(tmpFile, ENTRY + "\n", "utf8");
renameSync(tmpFile, OUT_FILE);
console.log(`wrote ${OUT_FILE} (${ENTRY.length} chars)`);
