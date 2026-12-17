# Liquidity watcher: crypto futures alerts

The owner asked for this on 2026-12-17: watch where money (trading volume) is flowing in crypto futures. When liquidity suddenly moves into a coin, analyse it right away, give trade scenarios with targets, and alert the owner's phone.
Write everything to the owner in short Arabic. This is technical analysis, not financial advice; say so in every alert. Never place trades, and never ask for exchange API keys.

## Data
Crypto.com connector (load with ToolSearch "crypto.com candlestick"):
- `get_tickers` (no filter) returns every instrument. Use the USD perpetuals only. In the list their names end in `USDPERP` (no hyphen, e.g. `BTCUSDPERP`); `get_candlestick` and `get_ticker` accept `BTCUSD-PERP`. If one form fails, try the other.
- `get_candlestick` returns the last 50 candles. Use `1h` for detection and `4h` for structure.
- `get_book` gives order-book depth if needed.

## Each run (hourly)
1. **Universe.** Call `get_tickers` once and keep the perpetuals with `volume_value` (24h USD) ≥ 250,000. Crypto.com's futures volumes are much smaller than Binance's; only about 6 perpetuals pass 2M. Skip stablecoins.
2. **Pre-filter.** Rank by |24h change| and by `volume_value`. Take the top 12 movers, plus anything whose 24h change is ≥ 8% up or down.
3. **Detect a liquidity spike.** For each candidate, get its `1h` candles and compute:
   - `spike` = the last *closed* 1h candle's `volume_usd` ÷ the average `volume_usd` of the 20 closed candles before it;
   - the last closed candle's % move and direction.

   It is an **alert** when `spike` ≥ 3 and the move is ≥ 1.5%, or when `spike` ≥ 5 with any move.
4. **Analyse each alert coin** (at most 3 per run, the strongest spikes first):
   - Get the `4h` candles. Trend: higher highs/lows or lower highs/lows over the last ~30 candles, and price vs the 20 and 50-period averages you compute from the closes.
   - Levels: the nearest 2–3 resistances and supports from recent swing highs and lows, and the edges of any consolidation.
   - Scenario in the direction of the spike:
     - entry zone: a pullback or a retest, never chasing the top of the spike candle;
     - stop: beyond the last swing;
     - three targets at the next levels;
     - the risk/reward to the first target.
   - Name the opposite scenario and its trigger too.
   - Flag thin books (volume_value < 1,000,000 on Crypto.com), a spike against the 4h trend, and any wick > 60% of the candle as higher risk. Remind the owner to check the same coin on Binance before entering.
5. **De-duplicate.** Do not alert the same coin in the same direction again within 6 hours, unless price has broken the previous alert's target 1 or its stop. Your earlier messages in this session are the record of past alerts.
6. **Alert.** For each alert coin, send a PushNotification first: one Arabic line under 200 characters, for example «سيولة قوية دخلت SOL: حجم 4.2x، +3.1% بالساعة. دخول 182–184، أهداف 188/192/197، وقف 179». Then write the full analysis as a message.
7. **No alerts.** Send no notification. Reply with one Arabic line: what was scanned and that nothing qualified.

## Risk notes (repeat briefly in each alert)
- Leverage of 2–3x at most.
- Risk 1–2% of capital per trade.
- Set the stop at entry.
- Check the funding rate.
- Crypto.com prices can differ slightly from Binance's.
