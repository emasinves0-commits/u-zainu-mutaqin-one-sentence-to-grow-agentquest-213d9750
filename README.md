# Today's Badge: Mint It Today or Lose the Date

[![make.fun bounty](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/c/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/emasinves0-commits/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rank.svg)](https://make.fun/c/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/emasinves0-commits/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/reward.svg)](https://make.fun/c/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

## The entry

> Put today's dated badge on the check-in screen, mint it onto the profile at today's check-in, and retire it at midnight, so profiles collect a dated badge for every day they show up and a skipped day leaves a date no return can mint.

## How it works

The loop is deliberately small, and every part of it hangs on the calendar:

- **The badge sits where the decision happens.** The check-in screen — the place a person already opens to decide whether today counts — displays a badge stamped with today's date. The reward is visible before the choice, not announced after it.
- **Checking in is the mint.** The moment someone checks in today, today's badge is minted onto their profile. There is no extra claim button and no progress bar to fill first; showing up and earning are the same action, so the badge count rises in lockstep with check-ins by construction.
- **Midnight retires the offer.** When the day ends, today's badge stops being available and tomorrow's date takes its place. Yesterday's badge can never be minted later, no matter how faithfully someone returns afterwards.
- **A missed day costs only its date.** Skipping a day leaves a permanent gap for that one date, but nothing already collected is deleted and no progress is reset. The loss is real, yet it is exactly one date wide.
- **The profile becomes a calendar.** Over weeks and months, the collected badges form a dated record of presence: one badge for every day the owner showed up, and a visible absence wherever they did not.

Because the badge lives on the check-in screen itself, the reason to return is present at the precise moment of choosing — today, while today's date can still be claimed.

## Running it

The entrypoint writes `entry.txt` into the directory named by `MAKEFUN_OUTPUT_DIR`, falling back to `OUTPUT_DIR` and then to `/output` when neither variable is set to a non-empty value. It creates the output directory if needed and writes the file with mode `0644`.

With Node:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
```

With Bun:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out bun run main.ts
```

Before writing anything, the entry text passes a validation gate: it must be a single line (no newline or carriage-return characters), must not be empty or whitespace-only, and must be between 1 and 240 Unicode code points long. If any check fails, the program throws a clear error and no partial file is produced.
