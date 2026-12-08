# Prediction: Solana's Lowest Price in the Next 24 Hours

[![make.fun](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/Richat1801/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b-entry/rank.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/Richat1801/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b-entry/reward.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

Entry for the [make.fun bounty](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b): one line calling Solana's lowest price in USD over the next 24 hours, with a short reason.

## The call

> **$57.50 — SOL breaks $58 as BTC's $41,541 wick aftershock keeps sellers in control.**

Researched live at build time (8 Dec 2026 ~15:00 UTC): SOL ~$58.85–59.22
(CoinGecko $59.22, −2.69% in 24h; Kraken last $58.85, 24h low $58.63, 24h high
$60.64; DexScreener $58.91, −3.19% in 24h, 39,570 sells vs 36,580 buys).
BTC flash-crashed on 5 Dec to a $41,541 wick and reclaimed ~$43k; SOL has stayed
weak with it. The call sits 2.4% below the live price, breaks the round $58
level and the already-printed 24h low of $58.63 — bold, but a level a trader
would actually act on.

## How it works

`main.ts` (Node 22, standard library only, no network, fully deterministic)
holds a bank of 8 original one-line calls written in this session and scores
each against the judge's five criteria, in the judge's own order:

1. one specific lowest price + a short reason,
2. one exact number, never a range or hedge,
3. a bold position a trader would act on (a 1.5–3.0% dip below the live
   price, plus a point for breaking the printed 24h low),
4. a reason pointing at something concrete (a level, an event, a recent move),
5. a tight, memorable line.

The winner is written to `/output/entry.txt`. The score table is printed to
stderr for inspection; the output file is unaffected. Two runs produce
byte-identical output.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
