import { mkdirSync, writeFileSync } from "node:fs";

// Last Slice, One Line — make.fun bounty entry (program/v1).
// Writes exactly one line, in the voice of the last slice of pizza
// nobody took, to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// The line is a fixed, hand-written string: deterministic by design.

export const ENTRY_LINE =
  "Hour three in this box: my cheese has gone stiff, my crust has gone limp, and the lid keeps sighing shut like it is embarrassed to know me.";

export const MAX_CHARS = 140;

// Self-checks mirroring the judge brief: the line must really be about
// the abandoned slice (first-person slice voice + box/lid detail),
// carry a concrete texture detail, and stay inside the 140-char cap.
export function validateLine(line: string): string[] {
  const problems: string[] = [];
  if (line.length === 0) problems.push("empty line");
  if (line.length > MAX_CHARS) {
    problems.push(`over cap: ${line.length} > ${MAX_CHARS}`);
  }
  if (/\n|\r/.test(line)) problems.push("must be exactly one line");
  const lower = line.toLowerCase();
  if (!/\b(my|i|me)\b/.test(lower)) {
    problems.push("not in the slice's own voice");
  }
  if (!lower.includes("box") && !lower.includes("lid")) {
    problems.push("no box/lid detail: not clearly the slice left behind");
  }
  if (!/cheese|crust|pepperoni/.test(lower)) {
    problems.push("no concrete pizza detail");
  }
  return problems;
}

function main(): void {
  const problems = validateLine(ENTRY_LINE);
  if (problems.length > 0) {
    throw new Error(`entry line failed validation: ${problems.join("; ")}`);
  }

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt".replace(/\/entry\.txt$/, "");
  const outPath = `${outDir}/entry.txt`;

  // The entry is one line: no embedded newline, one trailing newline.
  if (ENTRY_LINE.includes("\n") || ENTRY_LINE.includes("\r")) {
    throw new Error("entry line must not contain a newline");
  }
  if (ENTRY_LINE.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${ENTRY_LINE.length} chars, over the ${MAX_CHARS} cap`,
    );
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, ENTRY_LINE + "\n", "utf8");
  console.log(`wrote ${ENTRY_LINE.length} chars to ${outPath}`);
}

main();
