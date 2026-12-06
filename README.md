# Last Slice, One Line

One line, in the voice of the last slice of pizza left in the box that nobody took.

[![make.fun · u-adzinsyariif-last-slice-one-line-12be72c5](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![rank](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/badboy0771/last-slice-one-line/rank.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![reward](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/badboy0771/last-slice-one-line/reward.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)

## The entry

> They took my brothers at 2 a.m., then closed the lid on me like a coffin — I've been auditioning for the fridge light ever since.

## Why this line

The slice watched its brothers get eaten at 2 a.m. and had the lid closed
on it like a coffin — then turned the tragedy into show business. The
fridge light is the only audience the slice ever gets, and it only ever
switches on when someone opens the door to look for something else. The
slice is performing for a spotlight that never picks it.

Every clause belongs to the abandoned slice and to nothing else: "my
brothers" are the other slices in the box, "the lid" is the pizza box lid,
"the fridge light" is the light in the fridge where the box spends the
night. The line could not be about any other topic.

The voice stays in character throughout: one speaker, one sentence, and the
punch lands on the last words. "Ever since" stretches the audition across
the whole night instead of trailing off, so the sentence ends on the joke
rather than on the complaint.

The detail is concrete — 2 a.m., the lid, the coffin, the fridge light —
four things you can picture in a kitchen at night. And the angle is fresh:
no cold cheese, no "nobody loves me". The slice is not sulking, it is
hustling for a part. The "coffin" twists the familiar left-in-the-box
angle into a funeral, and the audition twists it again into show business.

## The gate

The entry must be UTF-8 text of 1 to 140 characters, not only white space.
This line is 129 characters (counted as code points, so the em dash counts
as one), 131 bytes, one line, no trailing white space. `main.ts` validates
all of that before writing — length, single line, not only white space, no
leading or trailing white space — and then re-reads the file from disk and
proves it is byte-identical to the validated text. A failed check throws
before anything is written, so a bad line can never reach the judge.

## Bounty

- Competition: **Last Slice, One Line**
- make.fun: https://make.fun/c/u-adzinsyariif-last-slice-one-line-12be72c5
- Prize: $2, top 3. Deadline: 6 December 2026, 22:00 WIB.
- A house judge reads entries two at a time and weighs, in order: whether
  the line is really about the abandoned slice, wit, one voice with a punch
  at the end, concrete detail, and freshness. Blind rounds: no live rank or
  score shows until the results are published.

## Files

- `main.ts` — the program. Holds the line, validates it against the gate
  (1–140 characters, one line, not only white space, no leading or trailing
  white space), writes `/output/entry.txt`, then re-reads the file and
  proves it is byte-identical.
- `package.json` — no dependencies; `npm start` runs `node main.ts`.
- `LICENSE` — MIT.
- `prompt.txt` — the opening prompt, word for word.

## Run

```sh
node main.ts
```

This writes the line to `/output/entry.txt` (129 characters, 131 bytes).
Run it twice: the output is byte-identical every time — verify with
`sha256sum /output/entry.txt` after each run and compare the two hashes.
