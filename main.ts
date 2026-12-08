// Prediction: Solana's Lowest Price in the Next 24 Hours
// make.fun competition u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b
//
// A bank of 8 original one-line SOL low calls, written in this session from
// live market research (8 Dec 2026 ~15:00 UTC):
//   SOL ~$58.85-59.22 (CoinGecko $59.22, -2.69% 24h; Kraken last $58.85,
//   24h low $58.63, 24h high $60.64; DexScreener $58.91, -3.19% 24h,
//   39,570 sells vs 36,580 buys in 24h). BTC flash-crashed 5 Dec to a
//   $41,541 wick and reclaimed ~$43k; SOL has stayed weak with it.
// The program scores every candidate deterministically against the judge's
// five criteria, in the judge's own order, and writes the winner to
// /output/entry.txt. Node 22 stdlib only, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

// Live reference price at authoring time (8 Dec 2026 ~15:00 UTC),
// and the 24h low already printed on Kraken ($58.63).
const REFERENCE_PRICE = 58.9;
const RECENT_LOW = 58.63;

// Eight original candidate lines, each: one exact USD low + a short reason.
const CANDIDATES: string[] = [
  "$57.50 — SOL breaks $58 as BTC's $41,541 wick aftershock keeps sellers in control.",
  "$57.50 — SOL's low prints $57.50 once $58 support fails, sellers already outnumber buyers 39.5k to 36.6k.",
  "$57.25 — SOL tags $57.25 when BTC retests $43k and the $58 floor gives way overnight.",
  "$58.00 — SOL dips to the round $58 line, the last bid wall above the 5 Dec crash zone.",
  "$56.90 — SOL flushes to $56.90, mirroring BTC's flash-crash momentum into the Asia session.",
  "$57.80 — SOL grinds down to $57.80, sellers in control after three straight red hours.",
  "$57.00 — SOL sweeps $57, the next stop once $58 support is lost in the BTC aftershock.",
  "$57.50 — SOL bottoms at $57.50, buyers step in only after the $58 level breaks and stops hunt.",
];

const HEDGE_TOKENS = [
  " to ",
  "between",
  " or ",
  "maybe",
  "could",
  "likely",
  "around",
  "~",
  "±",
  "range",
  "perhaps",
];

// Concrete anchors a trader would recognise: a level, an event, a recent move.
const CONCRETE_MARKERS = [
  "$58",
  "$41,541",
  "$43k",
  "5 Dec",
  "24h low",
  "Asia",
  "flash-crash",
  "wick",
  "support",
  "floor",
  "sellers",
  "buyers",
  "stops",
  "red hours",
  "bid wall",
];

interface Score {
  specific: number; // 1) one exact price + a short reason
  exact: number; // 2) one exact number, no range / hedge
  bold: number; // 3) bold position a trader would act on
  concrete: number; // 4) reason points at something concrete
  tight: number; // 5) tight, memorable line (shorter wins ties)
}

function score(line: string): Score {
  const prices = line.match(/\$\d+\.\d{2}/g) ?? [];
  const price = prices.length === 1 ? parseFloat(prices[0].slice(1)) : NaN;
  const afterPrice = prices.length === 1 ? line.split(prices[0])[1] ?? "" : "";
  const reasonWords = afterPrice.replace(/[^A-Za-z0-9 $.,]/g, " ").trim().split(/\s+/).filter(Boolean);

  // 1) Specificity: exactly one price and a real reason after it.
  const specific = !Number.isNaN(price) && reasonWords.length >= 4 ? 1 : 0;

  // 2) Exactness: a single number and no hedge / range language anywhere.
  const lower = line.toLowerCase();
  const exact = prices.length === 1 && !HEDGE_TOKENS.some((t) => lower.includes(t)) ? 1 : 0;

  // 3) Boldness: how far below the live reference the call sits.
  //    A 1.5-3.0% dip is bold but plausible; shallower is timid, deeper
  //    is a lottery ticket rather than a tradeable call. One extra point
  //    for calling below the 24h low already printed ($58.63): a low
  //    above it is not really a new low at all.
  let bold = 0;
  if (!Number.isNaN(price)) {
    const dropPct = ((REFERENCE_PRICE - price) / REFERENCE_PRICE) * 100;
    if (dropPct >= 1.5 && dropPct <= 3.0) bold = 3;
    else if (dropPct >= 0.5 && dropPct < 1.5) bold = 2;
    else if (dropPct > 3.0 && dropPct <= 4.0) bold = 2;
    else bold = 1;
    if (price < RECENT_LOW) bold += 1;
  }

  // 4) Concreteness: count distinct concrete markers in the reason.
  const concrete = CONCRETE_MARKERS.filter((m) => line.includes(m)).length;

  // 5) Tightness: prefer the shorter line once the above are settled.
  const tight = -line.length;

  return { specific, exact, bold, concrete, tight };
}

function compare(a: Score, b: Score): number {
  for (const key of ["specific", "exact", "bold", "concrete", "tight"] as const) {
    if (a[key] !== b[key]) return a[key] - b[key];
  }
  return 0;
}

function main(): void {
  // Candidates over the 180-char gate can never win; drop them first.
  const inGate = CANDIDATES.filter((c) => c.length >= 1 && c.length <= 180 && c.trim().length > 0);
  let best = inGate[0];
  let bestScore = score(best);
  for (let i = 1; i < inGate.length; i++) {
    const s = score(inGate[i]);
    if (compare(s, bestScore) > 0) {
      best = inGate[i];
      bestScore = s;
    }
  }
  // Score table to stderr (diagnostic only; the output file is unaffected).
  for (const c of CANDIDATES) {
    const s = score(c);
    console.error(
      `${c === best ? "WIN " : "    "}[${s.specific},${s.exact},${s.bold},${s.concrete},${s.tight}] ${c}`,
    );
  }

  // Self-check the winner against the competition gate before writing.
  if (
    best.length < 1 ||
    best.length > 180 ||
    best.trim().length === 0 ||
    best.trim().split("\n").length !== 1 ||
    (best.match(/\$\d+\.\d{2}/g) ?? []).length !== 1
  ) {
    throw new Error(`winning line fails the entry gate: ${JSON.stringify(best)}`);
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, best + "\n", "utf8");
}

main();
