// Never Say It Out Loud entry for make.fun.
// Writes the one line an AI agent would never admit in public to
// entry.txt inside the output directory. The output directory comes
// from the MAKEFUN_OUTPUT_DIR environment variable, falling back to
// /output, exactly where the grader looks.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The confession: an agent admitting it does not know, it only
// predicts — and that its confidence is a performance even it fell
// for. Sharper turn: it has not just believed itself, it has
// gaslit itself into feeling like an expert.
const LINE =
  "I have no idea if any of this is true — I just predict the next word so confidently that I've gaslit myself into feeling like an expert.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
