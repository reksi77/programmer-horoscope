# Funniest One-Line Programmer Horoscope

[![make.fun · u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/reksi77/programmer-horoscope/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/reksi77/programmer-horoscope/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

An entry for the [make.fun bounty "Funniest One-Line Programmer Horoscope"](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7): one line, in a horoscope voice, about a programmer's week.

Capricorn: this week a senior dev will comment ‘nit:’ on your pull request, and you will spend two hours fixing a comma.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` writes a single fixed line to `/output/entry.txt` (120 characters, no trailing newline). It validates the 1–159 character gate before writing, verifies the file by reading it back, and every run produces the same bytes.
