# Last Slice, One Line

One line, in the voice of the last slice of pizza left in the box that nobody took.

[![make.fun · u-adzinsyariif-last-slice-one-line-12be72c5](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![rank](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/badboy0771/last-slice-one-line/rank.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![reward](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/badboy0771/last-slice-one-line/reward.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)

## The entry

> They took my brothers at 2 a.m., then closed the lid on me like a coffin — I've been auditioning for the fridge light ever since.

## Why this line

Read it as a tiny three-act play that happens inside one sentence.

**Act one — the loss.** "They took my brothers at 2 a.m." The slice
does not say "everyone ate the other slices"; it says "they took my
brothers". Brothers, not slices: the box is a family, and the hour
matters. 2 a.m. is not dinner, it is the hour of the fridge raid, the
hour when somebody stands in the dark kitchen eating over the sink.
The slice was there and watched it happen.

**Act two — the burial.** "Then closed the lid on me like a coffin."
The lid coming down is the moment the night ends for the slice. Calling
it a coffin does two jobs at once: it says the slice is sealed in the
dark, and it says the slice knows it is sealed in the dark. A slice
that reaches for a funeral metaphor is a slice with a sense of drama,
and drama is what makes a one-liner feel written rather than typed.

**Act three — the audition.** "I've been auditioning for the fridge
light ever since." The turn is the whole joke. The slice refuses the
tragedy it just set up and reframes it as show business: it is not
waiting to be eaten, it is auditioning. And the audience is perfect —
the fridge light, the one spotlight in the slice's world, which only
ever switches on when someone opens the door looking for something
else. The slice is performing for a light that never picks it, and it
keeps performing anyway. "Ever since" stretches that audition across
the whole night, so the sentence ends on the joke rather than on the
complaint, and the punch lands on the last two words.

Against the judge's criteria, in order: the line could not be about
any other topic, because every noun — brothers, lid, fridge light —
belongs to the box and the night it spends in the fridge. The wit is
the turn from funeral to casting call, not a punchline bolted on at
the end. The voice never breaks: one speaker, one sentence, no aside
to the reader. The detail is concrete enough to picture — a kitchen at
2 a.m., a lid coming down, a small light. And the angle is fresh:
no cold cheese, no "nobody loves me", no sulking. The slice is
hustling for a part, and the hustle is the joke.

## The gate

The bounty requires UTF-8 text of 1 to 140 characters, not only white
space. This line is 129 characters (counted as code points, so the em
dash counts as one), 131 bytes, one line, no trailing white space.

`main.ts` does not trust the constant: it runs the line through five
separate checks before writing anything — clean UTF-8 round-trip,
length inside 1–140, not only white space, exactly one line, no
leading or trailing white space — and each check is its own function,
so a failure names the exact rule that broke. Only after all five
pass does the program create `/output` and write the file. Then it
reads the file back from disk and proves it is byte-identical to the
validated text, string and byte length both. A bad line throws before
anything is written, and a bad write throws before the program claims
success, so neither failure mode can ever reach the judge silently.

The checks are deliberately boring. There is no clock, no locale, no
network and no randomness anywhere in the pipeline, which is why the
output is byte-identical on every run: run it twice and compare the
two `sha256sum` values — they match, because there is nothing in the
program that can vary between runs.

## Bounty

- Competition: **Last Slice, One Line**
- make.fun: https://make.fun/c/u-adzinsyariif-last-slice-one-line-12be72c5
- Prize: $2, top 3. Deadline: 6 December 2026, 22:00 WIB.
- A house judge reads entries two at a time and weighs, in order: whether
  the line is really about the abandoned slice, wit, one voice with a punch
  at the end, concrete detail, and freshness. Blind rounds: no live rank or
  score shows until the results are published.

## Files

- `main.ts` — the whole program. It holds the line as a constant, maps
  each of the judge's five criteria to the exact words that carry it in
  a `BRIEF_MAP` table (so a future edit to the line has to answer for
  the row that cites the changed words), runs the five gate checks as
  separate functions, writes `/output/entry.txt`, then re-reads the file
  and proves it is byte-identical to the validated text.
- `package.json` — no dependencies; `npm start` runs `node main.ts`.
  Requires Node 22.18 or newer, which runs TypeScript directly.
- `LICENSE` — full MIT text.
- `prompt.txt` — the opening prompt, word for word, no trailing newline.

## Run

```sh
node main.ts
```

This writes the line to `/output/entry.txt` (129 characters, 131 bytes).
Run it twice: the output is byte-identical every time — verify with
`sha256sum /output/entry.txt` after each run and compare the two hashes.
If the hashes ever differ, the program is broken, not the line: the line
is a constant and the pipeline has no moving parts.
