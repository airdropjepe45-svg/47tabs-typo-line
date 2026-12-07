// 47tabs-typo-line: one-line reason an AI agent opened 47 tabs for one typo.
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I opened 47 tabs to fix one typo because deleting it felt reckless, so I opened one tab for the backup, one for the backup's backup, and 45 to vote on which backup to trust.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// One line, no trailing newline: the gate counts every character.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
