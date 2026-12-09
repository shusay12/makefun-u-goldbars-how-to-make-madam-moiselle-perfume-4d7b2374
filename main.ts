// Madam Moiselle perfume — DIY "inspired by" recipe entry.
// Writes one short recipe (gate: 1-280 UTF-8 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or $OUTPUT_DIR, or /output).
// Stdlib only, no network, no system calls, no writes outside the output dir.
//
// The recipe is an original recreation from the published scent notes only
// (the commercial formula is proprietary). Drops are essential-oil drops
// into 30 ml perfumer's alcohol; the numbers are parts, top:heart:base
// roughly 15:10:11, so the bright citrus opens first and the warm
// musk-vanilla base lingers.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// [note, drops] per accord, in the order the scent unfolds.
const TOP: Array<[string, number]> = [
  ["bergamot", 6],
  ["orange", 4],
  ["mandarin", 3],
  ["orange blossom", 2],
];
const HEART: Array<[string, number]> = [
  ["Turkish rose", 3],
  ["jasmine", 3],
  ["ylang ylang", 2],
  ["mimosa", 2],
];
const BASE: Array<[string, number]> = [
  ["patchouli", 2],
  ["vetiver", 2],
  ["vanilla", 2],
  ["tonka", 1],
  ["opoponax", 1],
  ["white musk", 2],
];

const accord = (label: string, notes: Array<[string, number]>): string =>
  `${label} ${notes.map(([name, drops]) => `${name} ${drops}`).join(", ")}`;

const ENTRY =
  `Madam Moiselle: 30ml alcohol. ${accord("Top", TOP)}. ` +
  `${accord("Heart", HEART)}. ${accord("Base", BASE)}. ` +
  "Shake; macerate 4 wks dark. Patch-test; citrus phototoxic.";

// Gate self-check: fail loudly rather than emit an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || !/\S/.test(ENTRY)) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
