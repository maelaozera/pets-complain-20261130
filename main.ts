// Pets Complain: One Line, One Laugh
// A cat files its grievance: the expensive bed vs. the box it came in.
import { mkdirSync, writeFileSync } from "node:fs";

// The chosen line, picked from six candidates for being the most specific,
// the most cat-voiced, and the funniest on first read.
const LINE =
  "You spent $90 on my bed. I sleep in the box. The box, Gary. THE BOX.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(
      `entry must be 1-140 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
