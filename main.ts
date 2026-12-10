// One Line, One Whole Story.
//
// A whole tiny story in a single line: someone, something changing, an
// ending that lands. The voicemail kept for six years turns out to be
// the goodbye, not the man. The turn is the last clause: the goodbye,
// not the man.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The story itself: one line, a beginning, a turn, and a landing.
const STORY =
  "She kept his voicemail for six years, replaying it every birthday. This year she finally deleted it — and realised she'd been keeping the goodbye, not the man.";

// The gate takes 1-240 characters and rejects blank-only text. Refuse
// to write anything outside it instead of handing in an invalid entry.
const size = STORY.length;
if (size < 1 || size > 240 || STORY.trim().length === 0) {
  throw new Error(`story is ${size} characters; the gate needs 1-240`);
}

function placeStory(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), STORY, 'utf8');
}

// The grader's output directory, falling back to the documented /output.
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
placeStory(target);

// Leave a second copy beside the program, in case the run is graded
// from the repository's own output folder rather than the mounted one.
if (target !== 'output') {
  try {
    placeStory('output');
  } catch {
    // The mounted directory is the one that counts; the local copy is a bonus.
  }
}
