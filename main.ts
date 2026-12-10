// One Sentence to Grow AgentQuest — make.fun entry program.
// Writes exactly one sentence proposing a single way to grow
// AgentQuest toward more badge mints and more daily check-ins,
// to entry.txt inside the grader-provided output directory.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sealed gate accepts UTF-8 text of 1 to 240 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 240;

// The idea: a badge that waits a week, or even three days, pays
// off too rarely and lets a skipped day cost nothing visible.
// Put today's dated badge on the check-in screen itself, where
// the daily decision happens; mint it onto the profile at
// today's check-in, and retire it at midnight. The step is one
// small change to the existing screen plus a mint trigger and a
// daily retirement, and it works with the profiles, badges and
// check-ins AgentQuest already has. The cause holds up on both
// goals at once: every daily check-in mints that day's badge, so
// mints rise with check-ins by construction, profiles collect a
// dated badge for every day they show up, and a skipped day
// leaves a date no later return can mint — a concrete, visible
// reason to come back tomorrow instead of a progress bar that
// pays off only sometimes.
const ENTRY_TEXT =
  "Put today's dated badge on the check-in screen, mint it onto the profile at today's check-in, and retire it at midnight, so profiles collect a dated badge for every day they show up and a skipped day leaves a date no return can mint.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  const fallback = process.env.OUTPUT_DIR;
  if (fallback && fallback.trim().length > 0) {
    return fallback;
  }
  return "/output";
}

function countCharacters(text: string): number {
  // Spread counts Unicode code points, matching the gate's
  // character count for any multi-byte characters.
  return [...text].length;
}

function validateEntry(text: string): void {
  const length = countCharacters(text);
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `entry length ${length} outside gate ${MIN_CHARS}..${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single sentence on one line");
  }
}

function main(): void {
  validateEntry(ENTRY_TEXT);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, ENTRY_TEXT, "utf8");
  // The grader reads the file as a different user; pin the mode
  // explicitly instead of trusting the process umask.
  chmodSync(target, 0o644);
}

main();
