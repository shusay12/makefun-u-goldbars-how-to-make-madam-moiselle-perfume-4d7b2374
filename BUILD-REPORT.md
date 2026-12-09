# Build report — How to Make Madam Moiselle Perfume

- Slug: `u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374`
- Prize: $2, 8 paid places. Deadline: 2026-12-10T00:30:00Z (Thu 07:30 WIB).
- Kit gate: `/output/entry.txt`, UTF-8, 1–280 characters, not only whitespace.
- Entrypoint: `main.ts` (Node 22, stdlib only). No network, no system calls,
  writes only to `$MAKEFUN_OUTPUT_DIR` / `$OUTPUT_DIR` (fallback `/output`).

## Entry text (277 characters)

> Madam Moiselle: 30ml alcohol. Top bergamot 6, orange 4, mandarin 3, orange blossom 2. Heart Turkish rose 3, jasmine 3, ylang ylang 2, mimosa 2. Base patchouli 2, vetiver 2, vanilla 2, tonka 1, opoponax 1, white musk 2. Shake; macerate 4 wks dark. Patch-test; citrus phototoxic.

- Character count: **277** (3 chars inside the 280 cap; no trailing newline).
- Output sha256: `cc98fb8bad481c32722582f3b744de115db41ee16feef9ed714d907b6dae85f0`
- Gate result: **PASS** — 277 chars, UTF-8, non-whitespace.

## Revisions of main.ts (this session)

1. v1: plain string constant entry, writes to the output dir.
2. v2: added the gate self-check (throws unless 1–280 chars, non-whitespace)
   and an output-dir comment. (First git commit, `2e62a06`, holds the v2 code;
   the uncommitted v1 was superseded in-session before the first commit.)
3. v3: entry built from structured top/heart/base note-group arrays
   (`548b198`), same output byte for byte.

## Two byte-identical runs (final v3 code)

```sh
MAKEFUN_OUTPUT_DIR=/tmp/mf-moiselle-a node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/mf-moiselle-b node main.ts
sha256sum /tmp/mf-moiselle-a/entry.txt /tmp/mf-moiselle-b/entry.txt
# cc98fb8bad481c32722582f3b744de115db41ee16feef9ed714d907b6dae85f0  both
# cmp: identical, 277 bytes each
```

Same hash was also produced by the v1 and v2 runs, confirming the revisions
did not change the output. Note: the first verification attempt used generic
`/tmp/mf-run1` / `/tmp/mf-run2` paths and collided with another process's
stale files in shared `/tmp`; the runs were redone with slug-specific
directories and verified clean.

## What the judge brief rewards (in order)

1. A short DIY recipe on the subject — this is one.
2. Fidelity to the scent profile — all 14 public notes are named, grouped by
   accord (top: orange, mandarin, bergamot, orange blossom; heart: Turkish
   rose, jasmine, ylang ylang, mimosa; base: patchouli, white musk, vanilla,
   vetiver, tonka, opoponax), with drops weighted so citrus opens first and
   the warm base lingers.
3. Followable steps — 30 ml carrier, drop counts per oil, shake, 4-week dark
   maceration.
4. Safety — patch-test warning plus the citrus-phototoxicity warning
   (the distinctive risk for a citrus-heavy blend).
5. Vividness/readability — the note order itself narrates the scent's
   unfolding; kept terse because length for its own sake does not count.

## Status

Built and verified locally. **Not submitted** — no GitHub repo created, no
submission made, `~/.makefun/credentials` untouched. Ready for the parent
agent to create the repo (`shusay12/makefun-u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374`),
bundle transcripts, and submit before the 2026-12-10T00:30:00Z deadline
(next blind round 2026-12-09T08:30:58Z).
