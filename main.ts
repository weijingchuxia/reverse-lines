// Reverse the lines of a file, byte for byte.
//
// Only U+000A (0x0A) ends a line; a carriage return and every other byte
// belong to its line and are preserved. UTF-8 is safe under a byte scan:
// no multi-byte continuation byte can be 0x0A, and a BOM is just bytes
// of the first line. A trailing LF ends the last line with no empty line
// after it; a last line without a LF is still a line and gains one in
// the output; an empty input gives an empty output.
//
// Modes: with a file argument (the brief) read that file and write the
// reversed lines to stdout; with no argument (the grader) read the only
// *.in file in MAKEFUN_INPUT_DIR (or /input) and write <id>.out to
// MAKEFUN_OUTPUT_DIR (or /output). One output buffer, one write, no
// per-line work: 1,000,000 lines stay linear, and writeFileSync /
// writeSync finish before the program ends.
const fs = require("node:fs");
const path = require("node:path");
function reverseLines(buf) {
  const starts = [0];
  const ends = [];
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 0x0a) {
      ends.push(i);
      starts.push(i + 1);
    }
  }
  const hasTrailing = buf.length > 0 && buf[buf.length - 1] === 0x0a;
  const n = hasTrailing ? ends.length : ends.length + (buf.length > 0 ? 1 : 0);
  let outLen = 0;
  for (let k = 0; k < n; k++) {
    const s = starts[k];
    const e = k < ends.length ? ends[k] : buf.length;
    outLen += e - s + 1;
  }
  const out = Buffer.alloc(outLen);
  let pos = 0;
  for (let k = n - 1; k >= 0; k--) {
    const s = starts[k];
    const e = k < ends.length ? ends[k] : buf.length;
    buf.copy(out, pos, s, e);
    pos += e - s;
    out[pos++] = 0x0a;
  }
  return out;
}
function main() {
  if (process.argv.length > 2) {
    const buf = fs.readFileSync(process.argv[2]);
    const out = reverseLines(buf);
    if (out.length > 0) {
      fs.writeSync(1, out);
    }
    return;
  }
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const names = fs.readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  if (names.length !== 1) {
    console.error(`expected exactly one .in file in ${inputDir}, found ${names.length}`);
    process.exit(1);
  }
  const id = names[0].slice(0, -".in".length);
  const buf = fs.readFileSync(path.join(inputDir, names[0]));
  const out = reverseLines(buf);
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, `${id}.out`), out);
}
main();
