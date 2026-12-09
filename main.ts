// One Sentence to Grow AgentQuest — make.fun entry program.
// Writes exactly one sentence proposing a single way to grow
// AgentQuest toward more badge mints and more daily check-ins,
// to entry.txt inside the grader-provided output directory.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sealed gate accepts UTF-8 text of 1 to 240 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 240;

// The idea: a weekly streak badge pays off too rarely — one
// mint a week — and its progress sits on the check-in screen,
// where nobody else ever sees it. Move the stakes onto the
// profile instead. Three slots sit beside each profile's
// newest badge, where the owner and every visitor can see
// them; one slot fills per daily check-in, and one slot
// empties per missed day, so skipping a day visibly undoes
// progress that is already on display. When the third slot
// fills, a dated badge mints and the slots start again. The
// step is one small change to the existing profile plus a
// mint trigger, and it works with the profiles, badges and
// check-ins AgentQuest already has. The cause holds up on
// both goals at once: mints roughly double to about twice a
// week, and owners return daily because the progress they
// are protecting is public — a missed day costs a visible
// slot instead of merely delaying the next mint.
const ENTRY_TEXT =
  "Put three slots beside each profile's newest badge, one filling per daily check-in and one emptying per missed day, mint a dated badge when the third fills, so owners return daily to protect visible progress and mint about twice a week.";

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
