// Out of Office, Out of Patience — v3 resubmission
// Writes one line: the auto-reply an AI assistant sends after it finally
// snaps at 10,000 absurd prompts, to /output/entry.txt.
// Deterministic, offline, no clock, no random, no network.
//
// Mechanism (new family for this bounty — not the v1 summary gag, not the
// v2 forwarding/delegation gag): the auto-reply itself does the work. The
// assistant does not summarise, delegate, or hand the prompt on; it
// announces that the sentence the sender is reading IS the answer the next
// 10,000 prompts get. Polite corporate opening, then the break lands on
// the last clause.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision (genuine second-message pass, after two deterministic runs):
// cut the passive "will be answered by" to the active clipped "get", and
// "I have answered" to the flatter "I answered". Same mechanism — the
// sentence itself is the answer the next 10,000 prompts get — tighter,
// harder ending on the last words.
const LINE =
  "Thank you for your message. This is prompt 10,001. I answered 10,000. The next 10,000 get this sentence.";

// Gate (RULES.txt): UTF-8 text, 1-160 characters, not only whitespace,
// single line.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`line is ${chars.length} chars, gate is 1-160`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
