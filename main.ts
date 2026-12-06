import { writeFileSync, mkdirSync } from "node:fs";
// Viral AI One-Line Jokes — gate 1-280 chars (competition.yaml). Winner-take-all $2; judge: original one-line joke, funnier, sharper surprise, truer observation, cleaner punchline.
const entry = "I locked my passport in the hotel safe and forgot the code. The safe has a helpline. The helpline asked for my passport. I am still in the lobby.";
if (entry.length < 1 || entry.length > 280) throw new Error(`entry is ${entry.length} chars, must be 1-280`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
