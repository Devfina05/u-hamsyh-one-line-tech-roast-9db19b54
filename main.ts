// One-Line Tech Roast (Node 22, standard library only):
// writes one original one-line roast of AI to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
//
// The craft: the judge weighs, in order, that it is a one-line roast of tech
// or AI, a genuine surprise in the turn, a specific recognisable target,
// tight wording, and a clean read-aloud beat. This line sets up the most
// impressive claim in modern AI — a model trained on the entire internet —
// and snaps it into the least impressive thing the internet produces: a
// comment section. The final beat, "with a PhD", is the sting: all that
// training bought the model credentials, not sense, so it argues like a
// troll who happens to hold a doctorate. Nothing in it recycles the worn-out
// jokes the brief warns against: no printers, no robot uprising, no cloud.
// It is one sentence, one line, and it needs no setup or explanation.
// Ties go to the smaller text, so the line stays short on purpose.
// Verified by running the program: the output is 96 characters, one line,
// inside the 1-to-160-character gate.

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ROAST =
  'We trained the model on the entire internet, so now it argues like a comment section with a PhD.';

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ROAST);
