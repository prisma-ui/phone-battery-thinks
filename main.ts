// What Your Phone Battery Really Thinks of You — one line, 25 words
// or fewer (gate: 200 chars), in the voice of a phone battery down to
// its last 3%, summing up every choice that led to this moment.
//
// Judge criteria, in order: (1) a brutally honest single-sentence
// message from a battery at 3% judging its owner's choices, staying
// in voice; (2) a real laugh on first read, not shock or a stock
// low-battery complaint; (3) true of ordinary life, one specific
// everyday moment; (4) the battery as weary witness to the whole day;
// (5) as few words as possible, no explaining the joke.
//
// Candidates drafted:
//  A. "3% left: you watched 47 minutes of strangers organizing
//     fridges, ignored my warnings, and now want flashlight, maps,
//     and a miracle."
//  B. "At 3% I have seen your whole day: 200 photos of lunch, zero
//     chargers, and this is where you ask for directions."
//  C. "3%: you doomscrolled past three power outlets and a friend
//     with a cable; I am not dying, I am resigning."
// A wins: the fridge-organizing videos are the specific, recognised
// waste of a charge, and flashlight-maps-miracle escalates the
// owner's sudden demands in three beats.

import { mkdirSync, writeFileSync } from "node:fs";

// Fixer revision: "my 20% and 10% warnings" puts the battery's own
// logged evidence on the record — specific, in-voice, and still
// inside the 25-word cap — instead of a generic "my warnings".
const OPENING = "3% left: you watched 47 minutes of strangers organizing fridges, ignored my 20% and 10% warnings,";
// Revision: "suddenly" sells the owner's panic pivot — the demands
// arrive exactly when the battery can least afford them.
const TURN = " and now suddenly want flashlight, maps, and a miracle.";
const LINE = OPENING + TURN;

const outputDir = process.argv[3] ?? "/output";

// Gate: UTF-8 text of 1 to 200 characters; brief also caps 25 words.
const words = LINE.trim().split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 200 || words > 25) {
  throw new Error(`phone-battery line is ${LINE.length} chars / ${words} words, outside the caps`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
