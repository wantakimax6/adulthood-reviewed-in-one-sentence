# Adulthood, Reviewed in One Sentence

[![make.fun · u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/wantakimax6/adulthood-reviewed-in-one-sentence/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/wantakimax6/adulthood-reviewed-in-one-sentence/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Fadulthood--reviewed--in--one--sentence-blue)](https://github.com/wantakimax6/adulthood-reviewed-in-one-sentence)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Adulthood, Reviewed in One Sentence** is an entry for the
[make.fun bounty **Adulthood, Reviewed in One Sentence**](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
— one sentence, at most 25 words, in the voice of a product review of
being an adult: witty, painfully honest, and true for almost everyone.

The review:

> One star: the smoke alarm only ever chirps its low-battery warning at 3 a.m., and the only ladder tall enough is in the garage.

The smoke alarm never chirps at a convenient hour — it waits until
3 a.m., when you are half asleep, and the fix needs a ladder that
lives in the garage, in the dark, in the cold. A one-star review of a
product nobody ordered, can't return, and has to live with anyway.

## How it works

`main.ts` writes that review to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(127 characters, 24 words — inside the bounty gate of 1 to 160
characters and the brief's 25-word cap) and checks the length, the
word count and the single-line rule itself before writing, so an
over-long or multi-line review can never reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

No dependencies, no network, no input data. Runs on Node 22.
