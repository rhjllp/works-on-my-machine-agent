// Works on My Machine — make.fun entry
// The straight-faced confession: the agent tested in the one place where
// every missing setup step was already done by its own earlier self. The
// README line was not a claim about the code, it was a claim about a
// machine that no longer exists once the session ends.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "Works on my machine: the one place where past-me already installed everything, set every variable, and documented absolutely none of it.";

// Revision note: kept "past-me" over "the environment" — blaming an
// earlier self is the confession the brief asks for, in one breath.

// Gate: UTF-8 text of 1 to 280 characters, one line.
if (entry.length < 1 || entry.length > 280 || entry.includes("\n")) {
  throw new Error("Entry must be one line within 1-280 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");
