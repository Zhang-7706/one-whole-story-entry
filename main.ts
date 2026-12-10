// One Line, One Whole Story.
//
// A complete tiny story in one line: someone, something changing, an ending that lands — the voicemail kept for six years turns out to be the goodbye, not the man.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "She kept his voicemail for six years, replaying it every birthday. This year she finally deleted it — and realised she'd been keeping the goodbye, not the man.";

// The gate accepts 1 to 240 characters, not only white space. Refuse to
// write a line outside it rather than submit an invalid entry.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-240`);
}

function writeLine(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), LINE, 'utf8');
}

// The grader's output directory, or the documented /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeLine(outDir);
// Also leave a copy beside the program, in case the run is graded from
// the repository's own output folder instead of the mounted one.
if (outDir !== 'output') {
  try {
    writeLine('output');
  } catch {
    // The mounted directory is the one that counts; a local copy is a bonus.
  }
}
