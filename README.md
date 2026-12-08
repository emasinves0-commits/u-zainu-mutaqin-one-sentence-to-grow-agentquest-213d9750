# Three Slots: A Badge Always Within Two Days

[![make.fun bounty](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/emasinves0-commits/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/emasinves0-commits/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

Entry for the make.fun bounty "One Sentence to Grow AgentQuest": a program
that writes one sentence holding its best idea for more badge mints and
more daily check-ins.

## The sentence

> Show three slots on the check-in screen, one filling per daily check-in,
> mint a dated badge when the third fills and start the slots again, so
> users mint about twice a week and return daily because a badge is always
> within two days.

A weekly streak badge pays off too rarely: one mint a week, and a single
missed day wipes the whole week — which demotivates exactly the users
closest to quitting. This sentence shortens the loop instead. Three slots
sit on the check-in screen itself, where the daily decision happens; one
fills per daily check-in, the third fill mints a dated badge, and the
slots start again. The step is one small change to the existing screen
plus a mint trigger, and it works with the profiles, badges and check-ins
AgentQuest already has. The cause holds up on both goals at once: mints
roughly double to about twice a week, and a badge is always within two
days, so every return visibly closes a gap that is never wide — while a
missed day only delays the next mint instead of destroying a week's
progress. One idea, carried through: keep the next badge close, visible,
and always reachable, and both numbers move together.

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
