// Left on Read, One Sentence: Your Funniest Excuse
//
// Three candidate angles I considered:
// 1. The approval committee: the message had to be forwarded to friends
//    and a group chat for a vote, and the vote is still tied. Very modern
//    and believable, but "sent it to the group chat" is a joke many people
//    have already made, so it risks feeling like a stock line.
// 2. Emotional buffering: opened it by accident, panicked, and now waiting
//    a respectful few days so it looks like being busy rather than frozen.
//    Fresh wording, though the "waiting to look busy" part is familiar.
// 3. The rehearsal: read it, practised a casual reply out loud like a job
//    interview, flubbed the audition, and now needs time to recover from
//    a conversation that never actually happened.
//
// Self-review: angle 3 wins. The setup is something a real, slightly
// chaotic person genuinely does (rehearsing a "casual" text out loud),
// so the excuse almost works as an excuse. The twist lands last and is
// the sharpest of the three: recovering from a conversation that never
// happened reframes the silence as exhaustion from imaginary effort.
// It avoids the stock sleeping / bad wifi / dead phone excuses entirely,
// reads aloud cleanly as one sentence, and stands alone with no context.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I saw it, rehearsed a casual reply out loud like a job interview, flubbed the audition, and now I need a day to recover from a conversation I never had.";

if (LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`entry line must be 1-240 characters, got ${LINE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`${LINE.length} characters`);
