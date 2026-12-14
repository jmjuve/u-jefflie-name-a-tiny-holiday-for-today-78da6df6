// main.ts — Name a Tiny Holiday for Today
//
// Writes a holiday name plus a one-line way to celebrate it (<=140 chars)
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt locally). Node
// standard library only.
//
// Draft thinking: charm and originality carry the judging, then a
// memorable name and a celebration you could actually do today. Abstract
// holidays ("Be Kind Day") fail the do-it-today test; grand ones fail
// "tiny". The winner should name a piece of furniture everyone already
// owns and a ritual everyone already performs guiltily: the chair where
// worn-once clothes live. Giving that chair an official day, a ceremony,
// and a thank-you turns a shared small shame into a celebration — and
// "sit elsewhere" is the joke's button, because the chair is occupied.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: "today's" pins the ritual to today, as the brief asks —
// this is a holiday you celebrate tonight, not a general housekeeping tip.
const entry =
  "Second-Chair Day: drape today's worn-once clothes over the chair " +
  "with full ceremony, thank them for their service, and sit elsewhere.";

// Gate self-checks: UTF-8 text of 1..140 characters, one line, not only
// white space; name and celebration must both survive any future edit.
function check(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 140) {
    problems.push(`length ${text.length} is outside 1..140`);
  }
  if (text.trim().length === 0) problems.push("entry is only white space");
  if (text.includes("\n")) problems.push("entry is not one line");
  if (!text.startsWith("Second-Chair Day:")) problems.push("holiday name missing");
  if (!text.includes("sit elsewhere")) problems.push("celebration button missing");
  return problems;
}

const problems = check(entry);
if (problems.length > 0) {
  for (const problem of problems) console.error(`main.ts: ${problem}`);
  process.exitCode = 1;
} else {
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "entry.txt"), entry + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync(join(out, "entry.txt"), 0o644);
  console.log(`entry.txt written (${entry.length + 1} chars incl. newline): ${entry}`);
}
