// How to Make Madam Moiselle Perfume — a short "inspired by" recipe
// for the fragrance, from its public notes.
//
// Madam Moiselle is a fresh floral: top of orange, mandarin, bergamot
// and orange blossom; heart of Turkish rose, jasmine, ylang ylang and
// mimosa; base of patchouli, white musk, vanilla, vetiver, tonka and
// opoponax. This recipe follows that structure in the same proportions
// — citrus top, floral heart, warm base — macerated in perfumer's
// alcohol, rested, aged two weeks, and patch-tested before skin use.
// It is an inspired-by blend, not the original formula.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Macerate 10 drops sweet orange, 6 bergamot, 5 mandarin, 3 orange blossom in 30ml alcohol; add 5 rose, 4 jasmine, 3 ylang ylang, 2 mimosa; rest 48h, then 3 patchouli, 2 white musk, 2 vanilla, 2 vetiver, 1 tonka, 1 opoponax; age 2 weeks in amber glass, strain, patch-test first.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 280 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`perfume line is ${LINE.length} characters, outside the 1-280 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
