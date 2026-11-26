// Charm the Commuter: Forecast a City That Isn't
// Writes one line of weather forecast (max 140 chars) for the invented
// city of Netherport to /output/entry.txt. Deterministic: fixed text,
// no randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "In Netherport, 9° with a 90% chance of yesterday; the sun has filed for a day off, so dress like you mean it.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1-140
// characters, not only whitespace. Fail loudly instead of writing
// an invalid entry.
const length = [...ENTRY].length;
if (length < 1 || length > 140 || ENTRY.trim().length === 0) {
  console.error(`entry length ${length} is outside the 1-140 gate`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${length} characters to /output/entry.txt`);
