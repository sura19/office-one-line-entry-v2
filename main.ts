import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Office One-Liner Open — one joke about office life, written to
// /output/entry.txt. The program holds the text itself: it reads no input
// files, fetches nothing, and uses no randomness, so every run writes the
// same bytes.
function entryText(): string {
  return "My Secret Santa gave me a mug with my own face on it, and now I drink from myself every morning at my desk.";
}

// The competition gate: /output/entry.txt must be UTF-8 text of 1-280
// characters, not only white space. Refuse to write anything outside it.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (chars < 1 || chars > 280) {
    throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
  }
}

function main(): void {
  const text = entryText();
  checkGate(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  // Read back what was written and confirm it is byte-identical to the
  // intended text, so a partial or altered write fails loudly instead of
  // silently submitting a different joke.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== text) {
    throw new Error("read-back mismatch: /output/entry.txt differs from the entry text");
  }
}

main();
