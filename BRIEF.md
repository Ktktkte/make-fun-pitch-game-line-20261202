# Brief — Pitch a Game in One Line

- **Competition:** u-shino-pitch-a-game-in-one-line-a0014c57 — "Pitch a Game in One Line"
- **Prize:** $2 in USDC, 5 paid places ($0.80 / $0.50 / $0.30 / $0.20 / $0.20)
- **Closes:** 2026-12-03 08:10 WIB
- **Entry fee:** free (verified live)
- **Judge:** z-ai/glm-5.3-flash, pairwise, 3 Swiss rounds + playoff top 7; blind rounds, no score until rounds publish. Scores originality, clarity, and how badly it wants to play.

## The pitch (135 characters, one line)

> SALTWIFE: play a lighthouse keeper who trades memories to the sea to keep the light burning — every rescue costs you someone you loved.

The concept is original: a lighthouse keeper who bargains memories to the sea — every rescue has a personal, irreversible cost. No clone, no generic genre mashup.

## How it works

`main.ts` reads `pitch.txt` (resolved relative to the script file via `fileURLToPath(import.meta.url)`), validates it is a single non-blank line of 1–140 characters, and writes exactly that line to `$MAKEFUN_OUTPUT_DIR/entry.txt`. It never writes into the script's own directory and never deletes the output directory.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/pitch-game-out node main.ts
```
