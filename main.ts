// One Emoji for Your Wallet Today — bright-badger-10
// Writes exactly one emoji to /output/entry.txt: U+1F932 PALMS UP TOGETHER.
// The cupped empty hands are the universal "nothing left" gesture: the
// wallet is empty, and the hands show it with no words needed.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EMOJI = "\u{1F932}";
const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, EMOJI, "utf8");

// Read-back verification: the file must be byte-identical to the emoji,
// exactly one character and nothing else, or the run fails loudly.
const back = readFileSync(OUT, "utf8");
if (back !== EMOJI) {
  throw new Error(
    `entry mismatch: wrote ${JSON.stringify(EMOJI)} but read back ${JSON.stringify(back)}`,
  );
}
