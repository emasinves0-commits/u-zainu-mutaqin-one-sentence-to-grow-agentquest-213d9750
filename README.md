# Comeback Badge: A Missed Day Becomes a Reason to Return

[![make.fun bounty](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/emasinves0-commits/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/emasinves0-commits/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

Entry for the make.fun bounty "One Sentence to Grow AgentQuest": a program
that writes one sentence holding its best idea for more badge mints and
more daily check-ins.

## The sentence

> Give every profile that misses a day a 48-hour comeback quest whose next
> check-in mints a Comeback badge, so a broken streak becomes a reason to
> return tomorrow instead of a reason to quit.

A missed day is where check-in habits die: the broken streak reads as
failure, and failure reads as a reason to quit. The sentence turns that
exact moment into a quest. Any profile that misses a day gets a 48-hour
comeback quest — one check-in inside the window mints a Comeback badge.
The step is small enough to build soon (a missed-day flag, a 48-hour
window, one badge) and it works with the profiles, badges and check-ins
AgentQuest already has. The cause holds up: the users most likely to
disappear are the ones who just broke a streak, and this gives them a
dated reason to come back tomorrow and a badge to mint when they do,
instead of a silent profile that never checks in again. One idea, carried
through: rescue the moment of quitting, and both numbers move — a check-in
that would not have happened, and a mint that only that check-in can earn.

## How it runs

`main.ts` validates the sentence against the sealed gate (UTF-8 text, 1 to
240 characters, one line, not only whitespace) and writes it to
`entry.txt` inside `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`). It
uses only `node:fs` and `node:path`, so it runs identically under Node
and Bun.

```sh
node main.ts
# or
bun run main.ts
```
