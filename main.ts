// Late Again: The One-Line Excuse-Off — make.fun entry (program/v1, text lane)
// Writes one line: the funniest excuse for arriving late.
// The line is a small deadpan scene: the narrator left early (7:10), but
// the car lit three warning lights and then held a twenty-minute debate
// about which one was the emergency. Concrete numbers, absurd escalation,
// and a cause a boss can picture — no "Sorry" opener, no traffic, alarm,
// bus, GPS, hearse, cat, or negotiation-with-an-object cliché.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I left at 7:10, and my car spent twenty minutes deciding which of its three warning lights was the emergency.";

const OUT = "/output/entry.txt";
const MAX_CHARS = 140;

function fail(message: string): never {
  console.error(`entry: ${message}`);
  process.exit(1);
}

// v2 (revisi nyata setelah run pertama): tambah guard satu kalimat —
// tepat satu titik (di akhir), tanpa "!" atau "?" — karena gate kompetisi
// meminta satu kalimat di bawah 140 karakter. Baris tidak berubah:
// 109 karakter, sha256 entry.txt v1
// cce8add5fbff5c5119177a15982c7796bc5a645be3cb026d64edecc37c28df62.
function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    fail(`line is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (LINE.trim().length === 0) {
    fail("line is only white space");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    fail("line must be a single line");
  }
  if (LINE.includes("  ")) {
    fail("line contains a double space");
  }
  if (!LINE.endsWith(".")) {
    fail("line must end with a full stop");
  }
  // One sentence: exactly one full stop, and no other sentence enders.
  const stops = [...LINE].filter((c) => c === ".").length;
  if (stops !== 1 || /[!?]/.test(LINE)) {
    fail("line must be exactly one sentence");
  }
  if (/^sorry/i.test(LINE)) {
    fail("line must not open with 'Sorry'");
  }
  // The excuse must name the delay's cause: the car's warning lights.
  if (!/warning lights/.test(LINE)) {
    fail("line must name the warning lights");
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  // Read back: the file on disk must be byte-identical to the line,
  // with no trailing newline or stray bytes added by the write.
  const back = readFileSync(OUT, "utf8");
  if (back !== LINE) {
    fail("entry.txt on disk differs from the line");
  }
  console.log(`entry: wrote ${chars} characters to ${OUT}`);
}

main();
