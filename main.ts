// installed-signature-line
//
// One system-prompt sentence aimed at a single, expensive habit: calling a
// library method the agent remembers from some other release instead of the
// one actually sitting in this project's dependency tree. The sentence
// reframes memory as documentation for a version that may never have been
// installed here, then gives the agent a check it can run before it writes
// the call, plus a hard rule for what an empty search result means.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const promptLine: string =
  "Memory documents a version this repo may not have installed: grep " +
  "node_modules for each library method's exact name, copy its .d.ts " +
  "signature, and treat zero hits as proof it does not exist here.";

// Gate guard: the bounty accepts UTF-8 text of 1-200 characters on one line.
// Refuse to emit anything outside that shape rather than ship a dead entry.
function assertGateShape(line: string): void {
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`entry is ${charCount} characters; gate allows 1-200`);
  }
  if (/[\r\n]/.test(line) || line.trim() !== line) {
    throw new Error("entry must be a single line with no edge whitespace");
  }
}

function emitEntry(destination: string): void {
  assertGateShape(promptLine);
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, promptLine + "\n", "utf8");
}

emitEntry("/output/entry.txt");
