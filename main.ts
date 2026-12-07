// Writes the roast. The runners-up and why they lost are in candidates.md.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST = "An AI agent is a cron job liberated from the burden of doing what you asked.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

if ([...ROAST].length > 160) throw new Error("roast is over 160 characters");
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ROAST, "utf8");
