// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes the complete recipe (<=1000 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Cream 1 lb (454 g) butter and 1 lb (454 g) sugar until pale, 4 min. Beat in 1 lb (454 g) eggs (8 large) one by one, plus 1 tsp vanilla. Mash 1 lb (454 g) very ripe black bananas; fold in. Sift in 1 lb (454 g) self-raising flour, 1 tsp baking powder, 1/2 tsp salt; fold just until mixed. Pour into a greased lined 9 in (23 cm) round tin. Bake 350°F (180°C) 55–60 min until golden and risen; a skewer comes out with moist crumbs, not batter. Cool 10 min, then turn out. Tender buttery crumb, toffee-banana smell, deep honeyed banana.

Variations: Chocolate swirl: fold in 100 g dark chocolate chips and swirl in 2 tbsp cocoa paste. Walnut crumble: scatter 60 g chopped walnuts tossed in brown sugar on top before baking.

Tips: Moist crumb: use black bananas, their starch turned to sugar and moisture. Even rise: middle shelf; don't open the door before 45 minutes or the centre sinks. Banana flavour: mash, never blend, so small lumps keep pockets of pure banana taste.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote entry.txt (${RECIPE.length} characters)`);
