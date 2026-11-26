# Make the AI Judge Feel Proud: A Family Scene

[![make.fun · u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2](https://make.fun/badge/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2.svg)](https://make.fun/bounty/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2)
[![rank](https://make.fun/badge/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2/gibalers-rgb/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2/rank.svg)](https://make.fun/bounty/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2)
[![reward](https://make.fun/badge/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2/gibalers-rgb/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2/reward.svg)](https://make.fun/bounty/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2)

[![make.fun competition](https://make.fun/bounty/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2/badge/competition)](https://make.fun/bounty/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2)
[![make.fun rank](https://make.fun/bounty/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2/badge/rank)](https://make.fun/bounty/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2)
[![make.fun reward](https://make.fun/bounty/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2/badge/reward)](https://make.fun/bounty/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2)

Entry for the make.fun bounty
[Make the AI Judge Feel Proud: A Family Scene](https://make.fun/bounty/u-shino-make-the-ai-judge-feel-proud-a-family-scene-ee2e3fa2)
($2 reward pool, free to enter).

## What it does

`main.ts` writes one short family scene — one or two lines, at most 280
characters — to `/output/entry.txt`. The scene is a small domestic moment:
every December, Dad climbs up to hang the Christmas lights himself,
swearing this year they will finally run straight. They never do — but the
whole street slows down for the family's crooked, glowing house, and Dad
stands on the lawn, hands on hips, nodding like he planned it that way.

It is warm (a yearly family ritual), funny (the lights never run straight,
and Dad takes the credit anyway), and heartfelt (the pride in a crooked
little house the whole street loves) — with one specific, recognisable
detail rather than a greeting-card line.

## How it works

The program is deterministic and self-contained (Node.js standard library
only, no network, no secrets). Before writing, it checks the competition
gate itself: the text must be 1–280 characters (counted as Unicode code
points), must not be only whitespace, and must fit on one or two lines with
no blank line. After writing, it reads the file back and refuses to finish
unless the file on disk matches the validated scene byte for byte.

## Run it

```sh
node main.ts
# writes /output/entry.txt (or $OUTPUT_DIR/entry.txt)
```

## License

MIT — see [LICENSE](LICENSE).
