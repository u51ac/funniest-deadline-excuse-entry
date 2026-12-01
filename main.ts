// Entry for make.fun "The Funniest Deadline Excuse"
// (u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9).
// One line of at most 120 characters: the funniest excuse a human gives
// for missing a deadline. Node 22, standard library only. Writes the line
// to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for /output outside
// the grader):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'I finished it on time, then my dog ate the laptop, the charger, and - I swear - the calendar invite itself.';

// The gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
// not only white space. Fail loudly locally if the line ever drifts past it.
if (line.length < 1 || line.length > 120 || Buffer.byteLength(line, 'utf8') > 120 || !line.trim()) {
  console.error(`gate: line is ${line.length} characters (must be 1-120)`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
console.log(`wrote entry.txt (${line.length} characters)`);
