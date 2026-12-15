// What your phone battery really thinks of you, entry writer.
// Why this line works: the battery speaks at exactly 3%, so the
// opening is its remaining charge and its patience at once. The
// charges against the owner are specific and sequential — full
// brightness spent stalking an ex, three chargers walked past —
// and the closing demand is the familiar one: open Maps and expect
// a dying phone to perform a miracle home.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const batteryLine =
  "3%: you burned me at full brightness stalking your ex, ignored three chargers, then opened Maps and expected a miracle home.";
const batteryLimit = 200;
const batteryWordLimit = 25;

// The gate counts characters, so spread into code points before measuring.
const batteryCount = [...batteryLine].length;
const batteryWords = batteryLine.trim().split(/\s+/).length;
if (batteryCount < 1 || batteryCount > batteryLimit) {
  throw new Error(
    `battery line has ${batteryCount} code points, outside 1..${batteryLimit}`,
  );
}
if (batteryWords > batteryWordLimit) {
  throw new Error(
    `battery line has ${batteryWords} words, over the ${batteryWordLimit}-word brief`,
  );
}
if (batteryLine.includes("\n") || batteryLine.includes("\r")) {
  throw new Error("battery line must stay on one line, like a last warning");
}
if (batteryLine.trim() === "") {
  throw new Error("battery line is whitespace-only; spend the last 3% wisely");
}
// Revised after the first local run (124/200, 21/25 words): keep the
// verdict byte-identical and guard its structure instead. It must
// open on the 3% warning and close on the impossible Maps miracle,
// with no leading/trailing whitespace, tabs, or double spaces — a
// dying battery does not waste characters on sloppy typing.
if (batteryLine !== batteryLine.trim()) {
  throw new Error("battery line must not start or end with whitespace");
}
if (batteryLine.includes("\t") || batteryLine.includes("  ")) {
  throw new Error("battery line must use single spaces, no tabs");
}
if (!batteryLine.startsWith("3%:") || !batteryLine.endsWith("miracle home.")) {
  throw new Error("battery line must run from 3% warning to Maps miracle");
}

const batteryOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(batteryOutDir, { recursive: true });
const batteryEntryPath = join(batteryOutDir, "entry.txt");
writeFileSync(batteryEntryPath, batteryLine, "utf8");
chmodSync(batteryEntryPath, 0o644);
console.log(
  `${batteryLine} (${batteryCount}/${batteryLimit} characters, ${batteryWords}/${batteryWordLimit} words)`,
);
