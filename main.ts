import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One sentence, 12 words: the CAPTCHA grid splits a bus across squares,
// and the corner square is where a human hesitates and a robot doesn't.
const line =
  "I've failed the robot test twice over whether a bus's corner counts.";

const words = line.split(/\s+/).length;
if (words > 25 || line.length < 1 || line.length > 250) {
  throw new Error(`entry out of caps: ${words} words, ${line.length} chars`);
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
// No trailing newline: the file is exactly the sentence, byte for byte.
writeFileSync(out, line, "utf8");
