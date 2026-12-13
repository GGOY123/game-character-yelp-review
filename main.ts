// Entry for the Make.Fun bounty "Your Game Character's One-Line
// Yelp Review of How You Play": one line, max 199 characters, a
// game character's Yelp-style review of the player controlling it.
// v2 REBUILD pilot after v1 (save-scum romance reloads) measured
// blind 1 at 55.9714% win rate, rank 1,233/4,399, triggering the
// pre-registered REBUILD gate (<70%). New mechanism family: the
// player loots the character's own mother's house and sells the
// plates back to her, so the grievance is a personal economy of
// shame with a concrete consequence. Judged against the kit
// brief's sealed order: (1) Yelp review by the character rating
// the player, (2) joke on one concrete habit with laugh and
// self-recognition, (3) character voice and pettiness, (4) star
// rating doing joking work, (5) economy. Strongest rebuild line
// in three independent scorings (23/25, bracket runner-up); if it
// measures below v1, v1 is restored via final pick.
import { mkdirSync, writeFileSync } from "node:fs";

const reviewLine =
  "★★☆☆☆ He steals every plate in my mother's house, then " +
  "sells them back to her. She gives him a discount. " +
  "I am no longer invited to dinner.";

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
