import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve every path relative to this script file, never process.cwd().
// The grader may run node from any working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const pitchPath = join(scriptDir, "pitch.txt");

function loadPitch(): string {
  const raw = readFileSync(pitchPath, "utf-8");
  // Strip a single trailing newline if present; the pitch itself is one line.
  const pitch = raw.replace(/\r?\n$/, "");
  if (pitch.length < 1 || pitch.length > 140) {
    throw new Error(`Pitch must be 1-140 characters, got ${pitch.length}.`);
  }
  if (pitch.includes("\n") || pitch.includes("\r") || pitch.trim().length === 0) {
    throw new Error("Pitch must be a single non-blank line.");
  }
  return pitch;
}

function main(): void {
  const pitch = loadPitch();
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set.");
  }
  // Write ONLY into $MAKEFUN_OUTPUT_DIR. Never delete it (it is a
  // bind-mount in the grader) and never write into the script's own dir.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), pitch, "utf-8");
  console.log(`Wrote entry.txt (${pitch.length} chars).`);
}

main();
