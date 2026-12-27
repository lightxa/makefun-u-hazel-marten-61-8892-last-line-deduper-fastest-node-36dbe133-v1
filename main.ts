import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";

// Last-line deduper: keep the last occurrence of every line, in the
// order those last occurrences appear. Lines are split on LF only and
// compared exactly, so spaces, case, CR and a leading BOM all matter.
//
// Grader mode (no arguments): read the single <id>.in file in /input
// and write /output/<id>.out.
// Local test mode: node main.ts <input-file> <output-file>

let inputPath: string;
let outputPath: string;

if (process.argv.length > 3) {
  inputPath = process.argv[2] as string;
  outputPath = process.argv[3] as string;
} else {
  const name = readdirSync("/input").find((entry) => entry.endsWith(".in")) as string;
  inputPath = "/input/" + name;
  mkdirSync("/output", { recursive: true });
  outputPath = "/output/" + name.slice(0, -3) + ".out";
}

const text = readFileSync(inputPath, "utf8");
const lines = text.split("\n");

// Input ends with a single newline, so split leaves one trailing empty
// sentinel that is not a real line. A lone "\n" file is one empty line:
// split gives ["", ""], and dropping the sentinel leaves [""].
if (lines[lines.length - 1] === "") {
  lines.pop();
}

// Scan from the end: the first time a line is seen from behind is its
// last occurrence from the front. Collect those, then reverse once so
// the output follows last-occurrence order.
const seen = new Set<string>();
const kept: string[] = [];

for (let i = lines.length - 1; i >= 0; i--) {
  const line = lines[i] as string;
  // add plus a size check hashes each line once, unlike has plus add.
  const before = seen.size;
  seen.add(line);
  if (seen.size !== before) {
    kept.push(line);
  }
}

kept.reverse();

writeFileSync(outputPath, kept.length === 0 ? "" : kept.join("\n") + "\n", "utf8");
