#!/usr/bin/env python3
"""Refresh watch/binance-coins.txt: crypto coins with a live USDT perpetual on Binance USDS-M futures.

Usage: python3 watch/binance_coins.py
Source 1: fapi.binance.com exchangeInfo (underlyingType COIN, TRADING, PERPETUAL, USDT).
          Binance answers HTTP 451 from US cloud servers, so this often fails here.
Source 2: CoinGecko's Binance Futures tickers (api.coingecko.com), perpetual USDT pairs.
Non-crypto contracts are dropped by CoinGecko's rwa_id/coin_id fields, with NON_CRYPTO below as a backstop
(it also drops gold-backed tokens such as PAXG and XAUT).
Multiplier prefixes are stripped (1000PEPE -> PEPE). The file is not overwritten on failure.
"""
import json, re, sys, time, urllib.request, urllib.error, datetime, pathlib

OUT = pathlib.Path(__file__).with_name("binance-coins.txt")
UA = {"User-Agent": "liquidity-watcher/1.0"}
# Tickers that are stocks, ETFs, metals, FX or indices, never crypto. Extend when a new one shows up.
NON_CRYPTO = set("""AAPL AMD AMZN AAOI COIN GOOGL GOOG META MSFT MSTR MRNA NFLX NVDA PLTR TSLA HOOD CRCL INTC
ORCL AVGO BABA SPY QQQ XAU XAG XPT XPD PAXG XAUT GOLD SILVER EUR GBP JPY SPX NDX DJI""".split())

def norm(base):
    return re.sub(r"^(1000000|1000|1M)", "", base.upper())

def get(url, tries=7):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1:
                raise
            time.sleep(30 * (i + 1))  # CoinGecko's free tier rate-limits shared IPs

def from_binance():
    info = get("https://fapi.binance.com/fapi/v1/exchangeInfo")
    return {norm(s["baseAsset"]) for s in info["symbols"]
            if s.get("contractType") == "PERPETUAL" and s.get("status") == "TRADING"
            and s.get("quoteAsset") == "USDT" and s.get("underlyingType") == "COIN"}

def from_coingecko():
    coins, page = set(), 1
    while page <= 10:
        d = get("https://api.coingecko.com/api/v3/derivatives/exchanges/binance_futures"
                f"?include_tickers=unexpired&page={page}")
        tickers = d.get("tickers") or []
        for t in tickers:
            # rwa_id marks stocks, commodities and indices; crypto has a coin_id and no rwa_id
            if (t.get("contract_type") == "perpetual" and str(t.get("target", "")).upper() == "USDT"
                    and t.get("coin_id") and not t.get("rwa_id")
                    and t.get("expired_at") is None and t.get("last_traded")):
                coins.add(norm(t["base"]))
        if len(tickers) < 100:
            break
        page += 1
        time.sleep(2)
    return coins

def main():
    coins, source = set(), ""
    for name, fn in (("Binance", from_binance), ("CoinGecko", from_coingecko)):
        try:
            coins, source = fn(), name
            if len(coins) >= 100:
                break
            print(f"{name}: only {len(coins)} coins", file=sys.stderr)
        except Exception as e:
            print(f"{name} failed: {e}", file=sys.stderr)
    coins -= NON_CRYPTO
    if len(coins) < 100:
        sys.exit(f"no usable list ({len(coins)} coins); keeping the existing {OUT.name}")
    stamp = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    OUT.write_text(f"# Binance USDT-M crypto perpetuals via {source}, refreshed {stamp}\n"
                   + "\n".join(sorted(coins)) + "\n")
    print(f"{len(coins)} coins from {source} -> {OUT}")

if __name__ == "__main__":
    main()
