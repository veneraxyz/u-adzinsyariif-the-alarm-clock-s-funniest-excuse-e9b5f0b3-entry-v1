import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You hit snooze nine times, so I took it as applause and kept you asleep for an encore.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
