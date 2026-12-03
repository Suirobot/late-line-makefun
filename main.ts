// Late Line, Big Laugh — entrypoint.
// Writes the funniest excuse for being late to work, in one line
// of at most 140 characters, to /output/entry.txt.
// Competition: u-adzinsyariif-late-line-big-laugh-5cda898d
// (make.fun, account @bangjacky). The excuse is assembled from
// beats below, so the setup and the punchline stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The excuse, beat by beat: the apology first, then the scene
// that caused the delay, then the deadpan reason it lasted.
const PARTS = [
  "Sorry I'm late — my bus was stuck behind a goose",
  "crossing the road for ten minutes,",
  "and nobody wanted to argue with it.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 140;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
