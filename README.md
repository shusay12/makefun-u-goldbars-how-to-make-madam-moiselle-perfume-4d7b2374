# How to Make Madam Moiselle Perfume

[![make.fun · u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
[![rank](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/shusay12/makefun-u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/rank.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
[![reward](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/shusay12/makefun-u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/reward.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)

A short DIY recipe for making Madam Moiselle perfume at home — an original
"inspired by" recreation built only from the published scent notes (the
commercial formula is proprietary). `main.ts` (Node 22, stdlib only) writes
the recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt` (277 characters, inside the
1–280 gate).

## The recipe

> Madam Moiselle: 30ml alcohol. Top bergamot 6, orange 4, mandarin 3, orange blossom 2. Heart Turkish rose 3, jasmine 3, ylang ylang 2, mimosa 2. Base patchouli 2, vetiver 2, vanilla 2, tonka 1, opoponax 1, white musk 2. Shake; macerate 4 wks dark. Patch-test; citrus phototoxic.

Numbers are essential-oil drops into 30 ml perfumer's alcohol. Top:heart:base
is roughly 15:10:11, so bright citrus opens first, a rose-jasmine heart
follows, and warm musk, vanilla and tonka linger. Shake, then macerate four
weeks in the dark before wearing. Patch-test first, and note the citrus oils
are phototoxic — keep treated skin out of strong sun.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

No network, no system calls, no writes outside the output directory.
