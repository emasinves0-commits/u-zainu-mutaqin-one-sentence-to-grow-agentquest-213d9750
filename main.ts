// One Sentence to Grow AgentQuest — make.fun entry program.
// Writes exactly one sentence proposing a single way to grow
// AgentQuest toward more badge mints and more daily check-ins,
// to entry.txt inside the grader-provided output directory.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sealed gate accepts UTF-8 text of 1 to 240 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 240;

// The idea: a missed day is where check-in habits die — the
// broken streak reads as failure, and failure reads as a reason
// to quit. The fix turns that exact moment into a quest. Any
// profile that misses a day gets a 48-hour comeback quest: one
// check-in inside the window mints a Comeback badge. The step
// is small enough to build soon — a missed-day flag, a 48-hour
// window, one badge — and it works with the profiles, badges
// and check-ins AgentQuest already has. The cause holds up:
// the users most likely to disappear are the ones who just
// broke a streak, and this gives them a dated reason to come
// back tomorrow and a badge to mint when they do, instead of
// a silent profile that never checks in again.
const ENTRY_TEXT =
  "Give every profile that misses a day a 48-hour comeback quest whose next check-in mints a Comeback badge, so a broken streak becomes a reason to return tomorrow instead of a reason to quit.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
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
