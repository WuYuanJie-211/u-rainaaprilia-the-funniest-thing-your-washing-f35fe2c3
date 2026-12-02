import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

// Round 3: the judge's own quoted question does the damage in one step —
// no lean-in, no inference hop; the clerk, the glance and "she in pink"
// put the humiliation on the record in open court.
const LINE =
  "I gave your white suit one spin with a red sports sock before your 9am hearing, and the judge glanced at the clerk: 'Who's she in pink?'";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

const MAX_CHARS = 140;
if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  console.error(`LINE: ${LINE}`);
  console.error(`line must be 1-${MAX_CHARS} chars, got ${LINE.length}`);
  process.exit(1);
}
if (!LINE.startsWith("I ")) {
  console.error(`LINE: ${LINE}`);
  console.error("line must be first-person, from the washing machine");
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("line must be a single line");
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf8" });
chmodSync(OUTPUT_PATH, 0o644);

const back = readFileSync(OUTPUT_PATH, "utf8");
const mode = statSync(OUTPUT_PATH).mode & 0o777;
if (back !== LINE) {
  throw new Error("entry.txt content does not match the line");
}
if (mode !== 0o644) {
  throw new Error(`entry.txt mode is ${mode.toString(8)}, expected 644`);
}
console.log(`Wrote ${OUTPUT_PATH} (${LINE.length} chars, mode 644)`);
console.log(LINE);
