// Sorry About the API Bill — make.fun entry.
// Writes the entry line to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in locally).
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Good news: the bug is fixed. Bad news: I fixed it 4,000 times. " +
  "The invoice now has its own invoice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
