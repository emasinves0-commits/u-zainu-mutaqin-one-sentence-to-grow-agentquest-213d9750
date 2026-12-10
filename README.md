# Today's Badge: Mint It Today or Lose the Date

[![make.fun bounty](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/c/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/emasinves0-commits/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rank.svg)](https://make.fun/c/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/emasinves0-commits/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/reward.svg)](https://make.fun/c/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

## The entry

> Put today's dated badge on the check-in screen, mint it onto the profile at today's check-in, and retire it at midnight, so profiles collect a dated badge for every day they show up and a skipped day leaves a date no return can mint.

## How it works

The check-in screen shows today's dated badge waiting to be earned.
One tap — today's check-in — mints that badge onto the profile
immediately, and at midnight the offer retires: tomorrow brings a
new date and a new badge.

That single loop welds the two goals together:

- **Every check-in is a mint.** There is no progress bar to fill
  and no ratio to trust: showing up today mints today's badge, so
  badge mints rise with daily check-ins by construction.
- **A skipped day costs a date, not progress.** Nothing already
  earned is ever taken away. What a lapse loses is the one thing
  no later return can buy back — that day's date in the collection.
- **The profile becomes a calendar.** Dated badges accumulate into
  a visible record of every day the owner showed up, and a gap in
  the dates is its own quiet argument for coming back tomorrow.

The badge sits exactly where the daily decision happens — on the
check-in screen — so the cause is felt at the moment of action,
while the growing date collection on the profile gives every
return a permanent, displayable payoff.

## Running it

The entrypoint writes the sentence above to `entry.txt` inside the
directory named by `MAKEFUN_OUTPUT_DIR` (falling back to
`OUTPUT_DIR`, then `/output`, when the variables are unset),
creating the directory if needed and setting the file mode to
`0644`.

With Node.js:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
```

With Bun:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out bun run main.ts
```

Before anything is written, the text passes a small validation gate:
it must be a single line (no `\n` or `\r`), it must not be empty or
whitespace-only, and its length must fall between 1 and 240 Unicode
code points. Text that fails the gate stops the run with a clear
error and leaves no partial file behind.
