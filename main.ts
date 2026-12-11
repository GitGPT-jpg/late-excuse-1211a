import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the funniest excuse for being late.
const line =
  "My neighbor's cat sat in my driveway like a tiny toll booth, and the toll was scratches. I paid in full.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
