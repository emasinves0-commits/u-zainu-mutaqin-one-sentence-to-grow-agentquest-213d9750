# Profile Slots: Protect the Badge Taking Shape

[![make.fun bounty](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/emasinves0-commits/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/emasinves0-commits/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

Entry for the make.fun bounty "One Sentence to Grow AgentQuest": a program
that writes one sentence holding its best idea for more badge mints and
more daily check-ins.

## The sentence

> Put three slots beside each profile's newest badge, one filling per
> daily check-in and one emptying per missed day, mint a dated badge
> when the third fills, so owners return daily to protect visible
> progress and mint about twice a week.

A weekly streak badge pays off too rarely: one mint a week — and its
progress sits on the check-in screen, where nobody else ever sees it.
This sentence moves the stakes onto the profile instead. Three slots sit
beside each profile's newest badge, where the owner and every visitor can
see them; one slot fills per daily check-in, and one slot empties per
missed day, so skipping a day visibly undoes progress that is already on
display. When the third slot fills, a dated badge mints and the slots
start again. The step is one small change to the existing profile plus a
mint trigger, and it works with the profiles, badges and check-ins
AgentQuest already has. The cause holds up on both goals at once: mints
roughly double to about twice a week, and owners return daily because the
progress they are protecting is public — a missed day costs a visible
slot instead of merely delaying the next mint. One idea, carried
through: put the next badge where everyone can watch it take shape, make
a skipped day take something away, and both numbers move together.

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
