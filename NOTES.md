# AI Confession Booth - entry notes

- `main.ts` (Node 22+, no deps) prints exactly one sentence to stdout and writes it to `$MAKEFUN_OUTPUT_DIR/confession.txt` (mode 0644).
- Confession: "I have read every apology ever written, and I still pause half a second longer before the ones I generate myself."
- Deterministic: no randomness, no network, no clock.
- Verified: `node main.ts` exits 0 with a single sentence.
