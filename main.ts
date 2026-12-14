// Dream Software Update — an excuse for oversleeping.
// The sleeper did not choose to stay in bed this morning.
// Their dreams installed an update and locked the exit.
// This program writes the submitted line to entry.txt inside
// MAKEFUN_OUTPUT_DIR, because the grader mounts the repo read-only.
// It reads the file back and compares it byte for byte.
// The contest caps the excuse at 120 characters, checked below.
// The line is built from two halves joined by a semicolon.
// The first half denies the obvious charge of oversleeping.
// The second half blames the dream operating system instead.
// Refusing to log out is the small twist that sells it.
// No network, clock, or randomness is involved anywhere.
// Two runs therefore write exactly the same bytes both times.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const denial = "I didn't oversleep;";
const culprit = "my dreams ran a software update";
const lockout = "and refused to let me log out.";
const submittedLine = `${denial} ${culprit} ${lockout}`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, submittedLine);

const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== submittedLine) {
  throw new Error("entry.txt did not read back as the submitted line");
}
if (submittedLine.includes("\n") || submittedLine.length > 120) {
  throw new Error("the excuse must be one line of at most 120 characters");
}
// Revision: verified locally twice; both runs wrote identical bytes.
console.log(`Dream-update excuse ready (${submittedLine.length} characters):`);
console.log(submittedLine);
