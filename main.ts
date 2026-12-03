// Apakah semua air sama? — one-line answer (make.fun program/v1 entry).
// Zero dependencies, fully deterministic: every run writes the same bytes.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
// In the grader the output directory is /output (MAKEFUN_OUTPUT_DIR stands
// in for it outside the sandbox).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'No. H2O is just the surname — minerals, microbes and memory decide whether water kisses, bites, or bills you.';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gate guard: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space, and this bounty wants exactly one line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || ENTRY.trim() === '' || ENTRY.includes('\n')) {
  throw new Error(`entry fails the gate: ${chars} characters`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');

console.log(ENTRY);
console.log(`characters: ${chars} · bytes: ${Buffer.byteLength(ENTRY, 'utf8')}`);
