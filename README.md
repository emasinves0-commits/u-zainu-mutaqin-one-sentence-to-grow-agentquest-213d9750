# Profile Slots: Protect the Badge Taking Shape

[![make.fun bounty](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/emasinves0-commits/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/emasinves0-commits/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

## The entry

> Put three slots beside each profile's newest badge, one filling per daily check-in and one emptying per missed day, mint a dated badge when the third fills, so owners return daily to protect visible progress and mint about twice a week.

## How it works

Every profile carries a row of three empty slots parked right next to
the owner's most recent badge — out in the open, where visitors see
them and, more importantly, where the owner sees them on every visit.

The row moves in both directions:

- **Show up, and a slot fills.** Each daily check-in lights one more
  slot, so consistency becomes something you can watch accumulating.
- **Skip a day, and a slot drains.** Missing a day does not merely
  pause progress; it visibly takes a filled slot away. Absence has a
  price tag, and the price is printed on the profile itself.
- **Fill the third slot, and a badge is minted.** The new badge
  carries the date it was earned, the row resets to empty, and the
  next badge starts taking shape immediately.

Three net fills per badge, minus one for every lapse, puts a steady
owner on roughly two fresh badges a week. That cadence is the point:
frequent enough that tomorrow's check-in always feels close to a
reward, scarce enough that each dated badge still means something.
Owners come back not to chase a number, but to defend a row of slots
that everyone can see — progress they would rather not watch drain.

## Running it

The entrypoint writes the sentence above to `entry.txt` inside the
directory named by `MAKEFUN_OUTPUT_DIR` (falling back to `/output`
when the variable is unset), creating the directory if needed and
setting the file mode to `0644`.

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
