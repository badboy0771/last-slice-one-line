// Last Slice, One Line — make.fun bounty entry.
//
// The program writes one line, in the voice of the last slice of pizza
// left in the box that nobody took, to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// How the line is built to the judge's brief, most important first:
//
// 1. Clearly about the abandoned slice. Every clause belongs to it and
//    to nothing else: "my brothers" are the other slices, "the lid" is
//    the pizza box lid, "the fridge light" is the light in the fridge
//    where the box spends the night. Nothing here could be about any
//    other topic.
// 2. Wit with a turn. The setup is a small tragedy — the slice watched
//    its brothers get eaten at 2 a.m. and had the lid closed on it like
//    a coffin — and the turn is that it has not given up: it has been
//    "auditioning for the fridge light ever since". The fridge light is
//    the only audience the slice ever gets, and it only ever switches
//    on when someone opens the door to look for something else. The
//    slice is performing for a spotlight that never picks it.
// 3. One voice, punch at the end. One speaker, one sentence, and the
//    sentence lands on its last words: "ever since" stretches the
//    audition across the whole night instead of trailing off.
// 4. Concrete detail. 2 a.m., the lid, the coffin, the fridge light —
//    four things you can picture in a kitchen at night, not a vague
//    complaint about being unwanted.
// 5. Freshness. No cold cheese, no "nobody loves me": the slice is not
//    sulking, it is hustling for a part. The "coffin" image twists the
//    familiar left-in-the-box angle into a funeral, and the audition
//    twists it again into show business.

// The entry: one line, spoken by the last slice of pizza in the box.
// 129 characters, one sentence, one line, no trailing white space.
const ENTRY =
  "They took my brothers at 2 a.m., then closed the lid on me like a coffin — I've been auditioning for the fridge light ever since.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space. Count code points, not UTF-16 units,
// so a multi-byte character such as the em dash counts as one.
const OUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function charCount(text: string): number {
  return [...text].length;
}

function validateEntry(text: string): void {
  const chars = charCount(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, outside the ${MIN_CHARS}–${MAX_CHARS} gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text !== text.trim()) {
    throw new Error("entry has leading or trailing white space");
  }
}

function verifyWritten(): void {
  // Round-trip check: what is on disk must be byte-identical to ENTRY,
  // so a partial write or an encoding surprise can never pass silently.
  const onDisk = readFileSync(OUT_PATH, "utf8");
  if (onDisk !== ENTRY) {
    throw new Error("entry on disk differs from the validated text");
  }
  const bytes = Buffer.byteLength(onDisk, "utf8");
  console.log(
    `wrote ${OUT_PATH}: ${charCount(onDisk)} characters, ${bytes} bytes, 1 line`,
  );
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  verifyWritten();
}

main();
