// Gate (competition.yaml): /output/entry.txt must be UTF-8 text of 1-1000
// characters, not only whitespace. Judge weighs, in order: accuracy to the
// public Black Opium notes (black coffee, vanilla, jasmine, orange blossom,
// pear, pink pepper, patchouli, cedar), real materials matching those notes
// with no invented notes, sensible weighable grams for a small batch,
// safe beginner mixing steps with realistic maceration/curing and a clear
// patch test, then plain clarity. So the recipe names every public note once,
// uses absolutes/essential oils/a cosmetic pear accord, makes a 50g (~55ml)
// 15% concentrate batch weighable on a 0.1g scale, and keeps the method in
// base-heart-top order with explicit safety limits.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Black Opium-inspired perfume (50g, ~55ml)
Coffee/vanilla lead; white-flower heart; pear/pink-pepper top.
Weigh (0.1g scale) into a clean dark glass bottle, in order:
2.8g vanilla absolute
1.9g coffee absolute
0.5g patchouli essential oil
0.4g cedarwood essential oil
0.5g jasmine absolute
0.5g orange blossom absolute
0.7g pear accord
0.2g pink pepper essential oil
42.5g perfumer's alcohol (95% ethanol)
Method: swirl the absolutes/oils 1 minute, add the alcohol slowly, cap and shake 30 seconds (15% concentrate).
Macerate capped, cool and dark, 3 weeks; shake gently daily in week 1. Cure 1 week undisturbed. Filter (paper coffee filter) if cloudy, decant to a spray bottle, label date and ingredients.
Safety: flammable—keep from flames, eyes and children; never ingest or apply absolutes/oils undiluted. Cosmetic-grade materials only: no food flavouring, vanilla extract or ground coffee. Patch-test 1 spray on inner elbow, wait 24 hours; stop if red, itchy or sore; avoid broken skin.`;

if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);
console.log(`wrote entry.txt: ${ENTRY.length} characters`);
