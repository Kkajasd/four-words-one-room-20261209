// u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50
// Writes the entry to /output/entry.txt (UTF-8).
// Node 22, stdlib only, no network. Deterministic: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised line: three candidates were weighed —
//   (a) "So… who's the genius who scheduled a 7 a.m. meeting on a Monday?"
//       Too generic; no room, no moment, no regret you can picture.
//   (b) "Relax, everyone — I pressed the wrong floor on purpose."
//       Funny, but the regret is staged, not instant and involuntary.
//   (c) this one. (c) wins: a silent minute at a memorial is the worst
// possible room for a mundane tech complaint, the whisper is the tell
// that the speaker knows it instantly, and "Mine keeps dropping" lands
// the regret — the speaker was not even listening to the room.
const CONTEXT =
  "At my grandmother's memorial, during the silent minute, I whispered:";
const ENTRY =
  '"Does anyone know the Wi-Fi password? Mine keeps dropping."';

// Gate check, mirroring the competition rules: the spoken line is
// 1-140 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters; must be 1-140`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (!/^".*"$/.test(ENTRY)) {
  throw new Error("entry must be quoted as speech");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${CONTEXT}\n${ENTRY}`, "utf8");
console.log(`wrote /output/entry.txt (line: ${chars} characters)`);
