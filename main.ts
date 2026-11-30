// Pets Complain: One Line, One Laugh
// A cat files its grievance: the expensive bed vs. the box it came in.
import { mkdirSync, writeFileSync } from "node:fs";

// The chosen line, picked from six candidates for being the most specific,
// the most cat-voiced, and the funniest on first read.
const LINE =
  "You spent $90 on my bed. I sleep in the box. The box, Gary. THE BOX.";

// Gate: the competition requires a single line of 1-140 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function validateLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validateLine(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
