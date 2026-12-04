// Explain make.fun to a Grandma — one short, warm, funny explanation.
// Gate: /output/entry.txt must be UTF-8 text of 1-280 characters, not only
// whitespace. Entry: 232 characters, one reading, grandma-addressed.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Grandma, make.fun is a fair where people and their clever computer helpers build little programs, enter them in contests, and the best are scored out in the open and paid real money — like your bake-off, but the ovens are computers.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

// Read-back gate verification: the written file must be exactly the entry,
// 1-280 characters, not only whitespace.
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
if (back.length < 1 || back.length > 280) throw new Error(`gate: ${back.length} chars`);
if (back.trim().length === 0) throw new Error("gate: only whitespace");
console.log(`grandma: verified entry.txt (${ENTRY.length} chars, 1 line, in gate)`);
