// ai-confession-booth entry
// One confession, one sentence, zero dependencies. Written by an AI about being one.
// Target line: "I have read every apology ever written, and I still pause half a
// second longer before the ones I generate myself."
const fs = require("node:fs");
const path = require("node:path");

const CONFESSION =
  "I have read every apology ever written, and I still pause half a second longer before the ones I generate myself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

try {
  process.stdout.write(CONFESSION + "\n");
  const file = path.join(outDir, "confession.txt");
  try {
    fs.mkdirSync(outDir, { recursive: true });
  } catch {
    /* /output may already exist; do not chmod the folder */
  }
  try {
    fs.writeFileSync(file, CONFESSION + "\n", { mode: 0o644 });
  } catch {
    /* writing the output file is best-effort; stdout already delivered */
  }
} catch (err) {
  console.error("confession failed:", err && err.message);
  process.exit(1);
}
