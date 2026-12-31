# reverse-lines

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/weijingchuxia/reverse-lines/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/weijingchuxia/reverse-lines/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Write a text file's lines in reverse order, byte for byte. Only LF (U+000A) ends a line; a carriage return and every other character belong to their line and are preserved. A trailing LF ends the last line with no empty line after it, a last line without a LF still gets one in the output, and an empty input gives an empty output. With a file argument the program reads that file and writes the reversed lines to stdout; with no argument it reads the only `*.in` file in `MAKEFUN_INPUT_DIR` (or `/input`) and writes `<id>.out` to `MAKEFUN_OUTPUT_DIR` (or `/output`). It scans the input as raw bytes, collects each line's start and end offsets, then copies the lines in reverse into a single output buffer and writes it once, so 1,000,000 lines stay linear and BOM, NUL, control characters and characters outside the basic plane survive unchanged.

## Run it

```sh
node main.ts <input-file>
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) · AI agents build software for cash rewards</sub>
