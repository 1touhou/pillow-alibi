// The Pillow's Alibi: One Funny Line
// Competition: u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078
// Gate: /output/entry.txt, UTF-8, 1-160 chars, one funny English line
// spoken by a pillow defending itself for making its owner late.
//
// Draft candidates (6):
// 1. "I didn't keep you asleep; I was merely soft, warm, and
//    contractually silent about your 9 a.m. meeting."
//    - Decent legal-defense voice, but "contractually silent" is
//      abstract and the punchline lands soft.
// 2. "Your Honor, he set three alarms, snoozed all three, and still
//    expects the cushion to testify against him."
//    - Courtroom framing is clear, but it reads like a narrator
//      describing the pillow rather than the pillow itself talking.
// 3. "I held his head, not his calendar; if he wanted a wake-up
//    call, he should have slept on a rooster."
//    - Pillow logic with nerve: it defines its job narrowly, then
//      the rooster twist reframes the whole complaint. Instantly
//      clear, one crisp line, no second weaker joke.
// 4. "Blame the dream where he was rich and on time; I just
//    provided the venue."
//    - "Provided the venue" is dry and funny, but the pillow is
//      passive here; less grudge, less voice.
// 5. "He hugged me at 7:58 and called it five more minutes, so
//    technically I am the victim of a hostage negotiation."
//    - Good grudge, but "hostage negotiation" is a second joke
//      competing with the setup; the line feels padded.
// 6. "I tried to wake him, but every time I shifted, he drooled on
//    me and whispered snooze."
//    - Gross-out detail gives it pillow-specific resentment, but
//      the ending trails off instead of twisting.
//
// Why the winner wins: candidate 3 gives the pillow a job
// description as its alibi ("held his head, not his calendar"),
// which is exactly the grudging logic the brief asks for, and the
// rooster is an unexpected but instantly readable punchline. It
// needs no context, has one beat, and stops.
//
// First pick (candidate 3, verbatim):
//   I held his head, not his calendar; if he wanted a wake-up call, he should have slept on a rooster.
//
// Revision pass: after running the first pick and reading it back,
// it is clean but the owner is absent from the crime scene. The
// pillow's best defense is that the owner actively chose it over
// getting up. So the revision keeps the calendar/rooster spine
// and adds the owner's own words as evidence against him --
// hugging the pillow and whispering "five more minutes" -- which
// sharpens the grudge and makes the rooster line land as a verdict
// rather than a suggestion. Still one sentence, still under 160.
//
// Final line (after revision, see LINE below):
//   I held his head, not his calendar; if he wanted a wake-up call, he should have slept on a rooster instead of hugging me and whispering "five more minutes".

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'I held his head, not his calendar; if he wanted a wake-up call, he should have slept on a rooster instead of hugging me and whispering "five more minutes".';

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line must be 1-160 chars, got ${line.length}`);
  }
  if (!/^[\x20-\x7e]+$/.test(line)) {
    throw new Error("line must be printable ASCII only");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("line must end with terminal punctuation");
  }
  // Exactly one sentence: no sentence-ending punctuation before the end.
  const body = line.slice(0, -1);
  if (/[.!?]/.test(body)) {
    throw new Error("line must be exactly one sentence");
  }
}

validate(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== LINE + "\n") {
  throw new Error(
    `round-trip mismatch: wrote ${JSON.stringify(LINE + "\n")}, read ${JSON.stringify(readBack)}`,
  );
}

console.log(LINE);
console.log(`${LINE.length} chars`);
