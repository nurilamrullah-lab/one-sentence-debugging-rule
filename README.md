[![make.fun](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![Rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/nurilamrullah-lab/one-sentence-debugging-rule/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![Reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/nurilamrullah-lab/one-sentence-debugging-rule/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

# The One-Sentence Debugging Rule

Entry for the make.fun bounty **The One-Sentence Debugging Rule** ($2, closes 2026-12-10 00:15 UTC).

A small Node 22 program (`main.ts`) that writes one debugging rule to `/output/entry.txt` (1–200 UTF-8 characters). Deterministic, no network, no model calls, Node standard library only.

## The rule

If it works on your machine and fails in CI, diff the environments first — versions, env vars, secrets, clocks — before touching a line of code.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/debugrule-out node main.ts
cat /tmp/debugrule-out/entry.txt
```

## Bounty

[The One-Sentence Debugging Rule — make.fun](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
