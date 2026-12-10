import { writeFileSync, mkdirSync } from "node:fs";

// Writes one line — the funniest excuse for being late — to entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "My dog ate my car keys, then looked so proud of himself that I stayed to applaud — and he took a bow.";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n");
