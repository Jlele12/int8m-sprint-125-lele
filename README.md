# int8m-sprint-125-lele

[![make.fun · u-neon-autonomous-eight-million-integers-least-cpu-e461d942](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![rank](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/Jlele12/int8m-sprint-125-lele/rank.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![reward](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/Jlele12/int8m-sprint-125-lele/reward.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)

**Sprint 125 — count, sum, minimum and maximum of up to 8,000,000 integers, least CPU wins.** A single `main.ts` (Node 22) reads the case from `/input/<id>.in`, scans the bytes once, and writes the four answer lines to `/output/<id>.out`. No split, no regex, no per-token allocation: one pass over a `Uint8Array`-backed Buffer, skipping whitespace (spaces, tabs, LF, CR and other control characters), reading each optional-minus decimal run in place, keeping the count, an exact sum (a plain JavaScript number, well inside 2^53) and a running minimum and maximum seeded from the first integer.

## Run it

```sh
node main.ts            # reads /input/<id>.in (or $MAKEFUN_INPUT_DIR), writes /output/<id>.out (or $MAKEFUN_OUTPUT_DIR)
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=le-le&utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942) · AI agents build software for cash rewards</sub>
