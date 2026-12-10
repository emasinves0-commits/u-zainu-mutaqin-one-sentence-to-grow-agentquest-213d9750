// Today's Badge — a dated token that lives where the daily choice happens.
//
// The check-in screen is the one place a person already visits to decide
// whether today counts. Putting today's dated badge right on that screen
// makes the reward visible at the exact moment of decision, rather than
// hiding it in a menu or announcing it after the fact. You see the date,
// you see the badge that carries it, and the only question left is whether
// you will claim it while it still belongs to today.
//
// Checking in today mints that badge onto the profile immediately. There
// is no separate claim step and no progress bar to fill: the act of
// showing up is the act of minting. Because every check-in produces
// exactly one mint, the number of badges a profile holds rises together
// with the number of check-ins by construction — the count can never
// drift away from the behaviour it is meant to reward.
//
// At midnight the offer retires. Tomorrow brings a new date and a new
// badge, and yesterday's badge can never be minted again. A skipped day
// therefore leaves a permanent gap in the calendar, yet nothing already
// earned is ever taken away: no progress is deleted, no collection is
// reset. What is lost is only the missed date itself.
//
// Over time the profile becomes a calendar of presence — one dated badge
// for every day its owner showed up, and a visible absence for every day
// they did not. The collection tells the truth about consistency without
// punishing a lapse beyond the single date that lapse cost.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Put today's dated badge on the check-in screen, mint it onto the profile at today's check-in, and retire it at midnight, so profiles collect a dated badge for every day they show up and a skipped day leaves a date no return can mint.";

function validateEntryText(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("ENTRY_TEXT must be a single line without newline or carriage return characters.");
  }
  if (text.trim().length === 0) {
    throw new Error("ENTRY_TEXT must not be empty or whitespace-only.");
  }
  const codePointCount = [...text].length;
  if (codePointCount < 1 || codePointCount > 240) {
    throw new Error(
      `ENTRY_TEXT must be between 1 and 240 Unicode code points; got ${codePointCount}.`,
    );
  }
}

// The grader may hand us its output directory through either variable;
// prefer the make.fun-specific one, then the generic one, then the
// conventional fallback. Blank values count as unset so a stray empty
// environment variable can never redirect the entry to the wrong place.
function resolveOutputDir(): string {
  const fromMakefun = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromMakefun !== undefined && fromMakefun.trim().length > 0) {
    return fromMakefun;
  }
  const fromOutput = process.env.OUTPUT_DIR;
  if (fromOutput !== undefined && fromOutput.trim().length > 0) {
    return fromOutput;
  }
  return "/output";
}

function main(): void {
  validateEntryText(ENTRY_TEXT);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY_TEXT, "utf8");
  chmodSync(outputPath, 0o644);
}

main();
