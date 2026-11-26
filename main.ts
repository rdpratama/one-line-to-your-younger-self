// One Line to Your Younger Self — the line an older self would send back.
// 136 characters, under the 200-character limit. The guard below makes
// sure the line can never silently drift past the gate, and that it stays
// exactly one line: the judge's brief rewards a line that lands in a
// breath, and a second sentence doing the work would already fail it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You will spend years trying to sound older, until one afternoon your mother calls you 'sir' on the phone — and you will wish she hadn't.";

if (
  line.length < 1 ||
  line.length > 200 ||
  line.trim().length === 0 ||
  line.includes("\n")
) {
  throw new Error(`entry must be one line of 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
