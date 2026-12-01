import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pets Complain: one complaint from a cat about its humans, 1..140 characters.
const LIMIT = 140;
const line = "I bring her a fresh dead mouse and she screams. He brings her dead flowers from the gas station and gets a kiss.";

const n = [...line].length;
if (n < 1 || n > LIMIT) throw new Error(`length ${n} is outside 1..${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line);
console.log(`wrote entry.txt (${n} characters)`);
