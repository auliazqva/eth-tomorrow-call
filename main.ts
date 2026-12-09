// eth-tomorrow-call
//
// Writes the single sharpest call on ETH for the next trading day:
// a direction, one key catalyst, and one exact invalidation price.
//
//   node main.ts
//
// Output goes to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: every run produces the same bytes.
//
// The call (182 characters, inside the 1-240 gate):
//   "ETH falls tomorrow: the FOMC dot plot at 19:00 UTC comes in hawkish,
//    lifting the dollar and draining risk appetite while ETH trades below
//    $1,500. Wrong if ETH trades above $1,476.00."
//
// Anchored 2026-12-09 00:08 UTC, before writing:
//   - ETH $1,430.76 (CoinGecko simple price API), down ~1.7% in 24h.
//   - The Federal Reserve decides at 19:00 UTC on 9 Dec: a 25bp hike to
//     4.00-4.25% is fully priced in, so the surprise lives in the dot plot
//     and the 2027 guidance. A hawkish dot plot lifts the dollar and
//     punishes risk assets; ETH, already below $1,500 and at a 52-week low
//     of $1,332.71 on 5 Dec, is the high-beta leg that bleeds first.
//   - Invalidation $1,476.00 sits above the print and above the level
//     analysts flag as the line that keeps the bearish bias intact
//     (ETH "holds below $1,476" = bearish). A trade above it breaks the
//     structure the call rests on, so it genuinely proves the call wrong.
//   - One catalyst only (the FOMC dot plot), one direction (down), one
//     exact price, no range, no approximation, no hedge.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "ETH falls tomorrow: the FOMC dot plot at 19:00 UTC comes in hawkish, " +
  "lifting the dollar and draining risk appetite while ETH trades below " +
  "$1,500. Wrong if ETH trades above $1,476.00.";

function printUsage(): void {
  console.log(
    [
      "Usage: node main.ts",
      "",
      "Writes the ETH call for the next trading day to",
      "$MAKEFUN_OUTPUT_DIR/entry.txt (default /output).",
      "The call is 182 characters, inside the 1-240 gate.",
    ].join("\n"),
  );
}

function main(): void {
  const argv = process.argv.slice(2);
  if (argv.includes("--help") || argv.includes("-h")) {
    printUsage();
    return;
  }
  // Guard the gate at runtime: a future edit that pushes the call outside
  // 1-240 characters must fail loudly here instead of shipping an entry
  // the sealed scorer would mark invalid (Valid 0, no prize).
  if (CALL.length < 1 || CALL.length > 240) {
    throw new Error(`call is ${CALL.length} characters, outside the 1-240 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
}

main();
