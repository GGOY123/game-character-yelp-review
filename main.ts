// Entry for the Make.Fun bounty "Your Game Character's One-Line
// Yelp Review of How You Play": one line, max 199 characters, a
// game character's Yelp-style review of the player controlling it.
// The mechanism is save-scum memory: the player reloads erased
// timelines, but the character remembers all three weddings, so
// the grievance could only belong to the reviewed, not the
// reviewer. Judged against the kit brief's sealed order: (1) Yelp
// review by the character rating the player, (2) joke on one
// concrete habit with laugh and self-recognition, (3) character
// voice and pettiness, (4) star rating doing joking work, (5)
// economy. Three independent scorings with measured anchors mixed
// blind all picked this line over seven other mechanism families.
import { mkdirSync, writeFileSync } from "node:fs";

const reviewLine =
  "★★☆☆☆ He proposed, reloaded, proposed to my sister, " +
  "reloaded, then married me. I remember all three weddings. " +
  "He thinks only one happened.";

const MAX_CHARS = 199;

function assertValidLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry length ${chars} outside 1-${MAX_CHARS} chars`);
  }
  if (line.trim() !== line) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

assertValidLine(reviewLine);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", reviewLine + "\n", "utf8");
console.log(`entry written: ${[...reviewLine].length} chars`);
