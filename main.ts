import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// Exactly one file sits in /input: the test case <id>.in. The grader mounts
// the case there; the process driver names the host directories with env.
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inName = readdirSync(inputDir)[0];
const buf = readFileSync(inputDir + "/" + inName);

// Byte-level scan: skip whitespace (space 32, LF 10, CR 13, tab 9, and any
// other control char), read each optional-minus decimal run in place. No
// string split, no per-token allocation.
let count = 0;
let sum = 0;
let mn = 0;
let mx = 0;
let first = true;
let i = 0;
const n = buf.length;
while (i < n) {
  const c = buf[i];
  if (c <= 32) {
    i++;
    continue;
  }
  let neg = false;
  if (c === 45) {
    neg = true;
    i++;
  }
  let v = 0;
  while (i < n) {
    const d = buf[i] - 48;
    if (d < 0 || d > 9) break;
    v = v * 10 + d;
    i++;
  }
  if (neg) v = -v;
  if (first) {
    mn = v;
    mx = v;
    first = false;
  } else {
    if (v < mn) mn = v;
    if (v > mx) mx = v;
  }
  sum += v;
  count++;
}

// Sum stays well inside 2^53, so a plain number adds it exactly.
const id = inName.replace(/\.[^.]*$/, "");
writeFileSync(outputDir + "/" + id + ".out", count + "\n" + sum + "\n" + mn + "\n" + mx + "\n");
