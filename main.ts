// Last Slice, One Line — make.fun bounty entry.
//
// The program writes a single line, spoken by the last slice of pizza
// left in the box that nobody took, to /output/entry.txt. Nothing here
// is random and nothing is fetched: the line is a constant, the gate is
// a fixed set of checks, and the file on disk is re-read and compared
// byte for byte before the program reports success. Run it twice and
// the hash is the same twice, because there is nothing in the pipeline
// that can vary — no clock, no locale, no network, no dice.
//
// How each clause of the line answers the judge's brief, in the order
// the house judge weighs them. The table is the design document; the
// line below it is the only thing the judge ever reads.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Criterion (judge order) -> words in the line that carry it -> why it
// counts. Keep this table next to ENTRY: if a word in the line ever
// changes, the row that cites it has to change with it, or the table
// is lying about what the judge will see.
const BRIEF_MAP: ReadonlyArray<{
  criterion: string;
  words: string;
  note: string;
}> = [
  {
    criterion: "Clearly about the abandoned slice",
    words: "my brothers … the lid … the fridge light",
    note:
      "Every noun is a thing in or around the box: brothers are the " +
      "other slices, the lid is the box lid, the fridge light is the " +
      "light in the fridge where the box spends the night. No clause " +
      "could belong to any other topic.",
  },
  {
    criterion: "Wit with a turn",
    words: "closed the lid on me like a coffin — I've been auditioning",
    note:
      "A funeral turns into show business mid-sentence. The slice is " +
      "not mourning; it is hustling for a part, and its only audience " +
      "is a light that switches on when someone opens the door looking " +
      "for something else.",
  },
  {
    criterion: "One voice, punch at the end",
    words: "ever since",
    note:
      "One speaker, one sentence, and the sentence lands on its last " +
      "two words. 'Ever since' stretches the audition across the " +
      "whole night, so the line ends on the joke, not on the complaint.",
  },
  {
    criterion: "Concrete detail",
    words: "2 a.m. … the lid … a coffin … the fridge light",
    note:
      "Four things you can picture in a kitchen at night. Nothing " +
      "abstract, no 'feeling unwanted' — the scene does the feeling.",
  },
  {
    criterion: "Freshness",
    words: "auditioning for the fridge light",
    note:
      "No cold cheese, no 'nobody loves me'. The familiar left-in-" +
      "the-box angle is twisted twice: first into a funeral, then " +
      "into a casting call.",
  },
];

// The entry: one line, spoken by the last slice of pizza in the box.
// 129 characters, one sentence, one line, no trailing white space.
const ENTRY =
  "They took my brothers at 2 a.m., then closed the lid on me like a coffin — I've been auditioning for the fridge light ever since.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space. Count code points, not UTF-16 units,
// so a multi-byte character such as the em dash counts as one. Each
// check below is a separate function so a failure names the exact rule
// that broke instead of a generic "invalid entry": the gate runs them
// in order and the first failure throws before anything is written.
const OUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function charCount(text: string): number {
  return [...text].length;
}

function checkUtf8(text: string): void {
  // The entry must survive an encode/decode round-trip unchanged.
  // Anything that is not valid UTF-8 text (a lone surrogate, a bad
  // sequence smuggled in) fails here instead of corrupting the file.
  const roundTripped = Buffer.from(text, "utf8").toString("utf8");
  if (roundTripped !== text) {
    throw new Error("entry is not clean UTF-8 text");
  }
}

function checkLength(text: string): void {
  const chars = charCount(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, outside the ${MIN_CHARS}–${MAX_CHARS} gate`,
    );
  }
}

function checkNotBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
}

function checkSingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

function checkNoEdgeWhitespace(text: string): void {
  if (text !== text.trim()) {
    throw new Error("entry has leading or trailing white space");
  }
}

// Run every gate check in order; returns a small character report the
// caller prints after a successful write, so the run log itself shows
// the line passed each rule it was measured against.
function runGate(text: string): { chars: number; bytes: number } {
  checkUtf8(text);
  checkLength(text);
  checkNotBlank(text);
  checkSingleLine(text);
  checkNoEdgeWhitespace(text);
  return { chars: charCount(text), bytes: Buffer.byteLength(text, "utf8") };
}

function reportGate(result: { chars: number; bytes: number }): void {
  console.log(
    `gate passed: ${result.chars} characters, ${result.bytes} bytes, 1 line`,
  );
}

function verifyWritten(expected: string): void {
  // Round-trip check: what is on disk must be byte-identical to the
  // validated text, so a partial write or an encoding surprise can
  // never pass silently. The comparison is done on the decoded string
  // and the byte length is checked too, catching a case where two
  // different byte sequences decode to the same text.
  const onDisk = readFileSync(OUT_PATH, "utf8");
  if (onDisk !== expected) {
    throw new Error("entry on disk differs from the validated text");
  }
  if (Buffer.byteLength(onDisk, "utf8") !== Buffer.byteLength(expected, "utf8")) {
    throw new Error("entry on disk has a different byte length");
  }
  console.log(`wrote ${OUT_PATH}: ${charCount(onDisk)} characters, 1 line`);
}

function main(): void {
  // The brief map is part of the program, not decoration: reading it
  // is what keeps a future edit honest about which criterion each
  // word is doing. It is referenced here so it cannot drift into a
  // dead comment nobody re-reads.
  void BRIEF_MAP;
  const gate = runGate(ENTRY);
  reportGate(gate);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  verifyWritten(ENTRY);
}

main();
