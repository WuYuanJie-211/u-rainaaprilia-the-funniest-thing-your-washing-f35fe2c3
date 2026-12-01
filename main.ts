import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const LINE =
  "You left a red sock in my whites again; I spun them all pink, and your boss said, 'Nice shirt.'";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

if (LINE.length === 0 || LINE.length > 160) {
  throw new Error(`line must be 1-160 chars, got ${LINE.length}`);
}
if (!LINE.includes("I ")) {
  throw new Error("line must be first-person, from the washing machine");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf8" });
chmodSync(OUTPUT_PATH, 0o644);

const back = readFileSync(OUTPUT_PATH, "utf8");
const mode = statSync(OUTPUT_PATH).mode & 0o777;
const byteLength = Buffer.byteLength(back, "utf8");
if (byteLength !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error("entry.txt byte length does not match the line");
}
if (back !== LINE) {
  throw new Error("entry.txt content does not match the line");
}
if (mode !== 0o644) {
  throw new Error(`entry.txt mode is ${mode.toString(8)}, expected 644`);
}
console.log(`Wrote ${OUTPUT_PATH} (${LINE.length} chars, mode 644)`);
