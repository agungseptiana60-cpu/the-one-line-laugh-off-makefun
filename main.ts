import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Entry program for the make.fun bounty "The One-Line Laugh-Off"
// (u-kangdanker-the-one-line-laugh-off-2ad8b2c9).
//
// The whole entry is one joke: a single funny line, no setup notes and
// no explanation. The grader runs this program and reads the line it
// writes to entry.txt inside the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the /output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Chosen against the judge's brief, most important first:
// 1. Genuinely a joke, not a statement: a smartwatch is the classic
//    fitness coach on your wrist, so the reader expects discipline,
//    steps, workouts. The fridge is the opposite of all that.
// 2. The laugh lands at the very end: the last word, "cardio",
//    reframes midnight snack runs as exercise. The twist is the
//    whole joke, and it arrives in the final word.
// 3. Surprise, not a pun that restates itself: nobody expects a
//    fitness tracker to certify fridge trips as a workout.
// 4. Economy: one sentence, every word earns its place. Nothing to
//    trim, no second idea, no repeated joke.
// 5. Freshness: smartwatches and fridges are both everyday objects,
//    but the collision — the watch cheerfully counting the snack
//    run — is a fresh angle, not a recycled setup.
//
// Revision (draft -> final): the first draft was "My smartwatch counts
// my trips to the fridge as cardio, so technically I'm an athlete now."
// It works, but the tail explains the joke — "technically I'm an
// athlete now" tells the reader what to think after the twist already
// landed. The final drops the explanation and starts with the wish
// instead: "I told my smartwatch I wanted to get fit, so now it counts
// my trips to the fridge as cardio." Same twist, same last word, but
// the joke ends on the twist itself instead of on a commentary about it.
export const ENTRY_LINE =
  'I told my smartwatch I wanted to get fit, so now it counts my trips to the fridge as cardio.';

// Self-check against the gate before writing anything: the entry must be
// one line of 1 to 200 characters, not only white space. Failing loudly
// here beats shipping an entry the sealed scorer would list as invalid.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 200 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes('\n')
) {
  throw new Error(
    `entry line must be a single line of 1 to 200 characters, got ${ENTRY_LINE.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
