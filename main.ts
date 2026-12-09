// u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993
// make.fun entry (program/v1, Node 22+).
// The program writes ONE sentence — the single best upgrade for a
// packet of instant noodles — to /output/entry.txt (gate: exactly
// one sentence, 1 to 180 characters, UTF-8). Deterministic: no
// network, no clock, no randomness, no dependencies. The text is a
// fixed string, so every run writes identical bytes.
// Design rationale (bounty rule + top-3 analysis): the field is
// flooded with jammy eggs, chili crisp, miso butter and peanut
// butter — every one of those upgrades already appears dozens of
// times in the 2,160 submissions. The winning move is a premium,
// surprising ingredient nobody else used: bottarga (cured fish
// roe), a real restaurant luxury. Pola 4: the headline number
// beats the lookalikes — 5g of bottarga + a $28 trattoria price
// anchor — and the hook is sensory (briny, golden) with a
// transformation arc: a cheap packet becomes a bowl a seaside
// trattoria would charge $28 for. One sentence, 174 chars, inside
// the 180 gate. NOTE: the batch brief's "Pola 4 recipe 1,400-2,600
// byte" pattern CONFLICTS with this bounty — the bounty requires
// ONE sentence, max 180 characters, so the long-recipe form was
// deliberately NOT used; the gate in requirements.json wins.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this upgrade works: bottarga alone is salty and one-note, but brown
// butter gives it a nutty fat to dissolve into, lemon zest cuts the richness
// with acid, and chilli adds heat — four small moves that together make a
// 40-cent packet read as a $28 bowl, not just a packet with an expensive topping.
const ENTRY =
  "Grate 5g of bottarga over the noodles with brown butter, lemon zest and chilli, and the cheap packet turns into a briny, golden bowl a seaside trattoria would charge $28 for.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
// Sanity check: exactly one sentence, 1-180 characters.
const size = [...ENTRY].length;
const sentences = (ENTRY.match(/\./g) ?? []).length;
if (size < 1 || size > 180) {
  throw new Error(`entry size ${size} characters is outside the 1-180 gate`);
}
if (sentences !== 1) {
  throw new Error(`entry has ${sentences} sentences, gate requires exactly 1`);
}
