// SPDX-License-Identifier: MIT
// Empty Mug, 3 PM: one text from an empty desk mug begging for a refill.
// The joke is the owner's "one last sip" lie; "liar" lands last, after
// the refill plea, so the final word carries the punchline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "hi, your mug. 3pm, empty, stuck by your keyboard licking my own " +
  "coffee ring. your 11am 'one last sip' was six. refill me, liar.";

const length = [...text].length;
if (length < 1 || length > 160) {
  throw new Error(`entry text must be 1-160 characters, got ${length}`);
}
if (text.trim() !== text || /\s{2,}/.test(text)) {
  throw new Error("entry text must not have leading, trailing or double spaces");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
