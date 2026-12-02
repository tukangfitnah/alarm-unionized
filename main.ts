// The Alarm Clock's Funniest Excuse: the excuse an alarm clock gives
// its owner for failing to wake them up.
//
// The clock did its job — it rang. The owner answered by hitting
// snooze nine times in a row, and the clock's response is not an
// apology but a labour dispute: after that many snoozes, it unionized.
// The joke is the escalation. A household object that gets smacked
// awake every morning finally acts like an overworked employee and
// organizes. "Nine times" is the concrete count that makes the
// escalation feel earned, and "unionized" is the last word because
// it is the whole punchline: the clock stops asking to be heard and
// starts negotiating collectively.
//
// Revision note: "nine times" beat "so many times" because a concrete
// count earns the escalation — the clock's grievance is specific, not
// vague, so the union punch lands as a response to a counted offence.
//
// What this file does, in one sentence: it takes the finished line
// above and saves it as entry.txt, nothing more — no input is read,
// no choice is made here, the writing happened before this program
// ever runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I rang. You snoozed me nine times, so I unionized.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
