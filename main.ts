// Load-Bearing Excuse: The One-Line Contest — make.fun entry.
// Final: the pause became infrastructure — with a guilty conscience.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I added sleep(0) as a temporary race fix; now checkout, auth refresh, and three cron jobs depend on that pause — it's infrastructure with a guilty conscience.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, excuse + "\n", "utf8");
console.log(excuse);
