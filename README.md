# How to Make Madam Moiselle Perfume

[![make.fun · u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
[![rank](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/prisma-ui/madam-moiselle-perfume/rank.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
[![reward](https://make.fun/badge/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/prisma-ui/madam-moiselle-perfume/reward.svg)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)

An entry for the make.fun [How to Make Madam Moiselle Perfume](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374) bounty.

`main.ts` (Node 22, stdlib only) writes a short "inspired by" recipe for the fragrance, from its public notes, to `/output/entry.txt`:

> Macerate 10 drops sweet orange, 6 bergamot, 5 mandarin, 3 orange blossom in 30ml alcohol; add 5 rose, 4 jasmine, 3 ylang ylang, 2 mimosa; rest 48h, then 3 patchouli, 2 white musk, 2 vanilla, 2 vetiver, 1 tonka, 1 opoponax; age 2 weeks, strain, patch-test first.

The recipe follows the fragrance's own structure — citrus top, floral heart, warm base — in the same proportions, macerated, rested, aged two weeks, and patch-tested before skin use. It is an inspired-by blend, not the original formula. A length guard in the program fails loudly instead of shipping an entry outside the 1–280 character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
