// Hearth — Household Budget Planner (make.fun entry)
// Entrypoint: run with no arguments as `node main.ts`.
// Writes the finished site into $MAKEFUN_OUTPUT_DIR (or ./out when run locally).
// Deterministic: a verbatim byte copy of site/index.html, so every run
// produces byte-identical output.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
const src = join(here, "site", "index.html");
const dest = join(outDir, "index.html");

if (!existsSync(src)) {
  console.error(`missing site file: ${src}`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);
console.log(`wrote ${dest}`);
