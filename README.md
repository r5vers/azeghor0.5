# AZEGHOR · AI Trading Sanctum

A private, cathedral-dark operating system for an AI trading intelligence engine
focused on **EURUSD** and **XAUUSD**. Liquid-glass materials, gothic-luxury
typography, ambient motion — built to feel like Apple designing a trading OS
inside a gothic monastery.

> Dependency-free. Pure HTML / CSS / Canvas JS. 60 FPS ambient field & charts.

## Pages
| Page | File | Purpose |
|------|------|---------|
| Command Center | `index.html` | Central chart, bias, regime, confidence, probability |
| AI Core | `pages/ai-core.html` | Engine vitals, health, feeds, process monitor |
| Live Signals | `pages/signals.html` | Premium signal cards (entry/SL/TP/RR/prob/quality) |
| Trading Journal | `pages/journal.html` | Notebook archive with filter & search |
| Database Center | `pages/database.html` | Trade ledger, logs, timeline, AI decisions |
| Liquidity Vault | `pages/liquidity.html` | Glowing liquidity strata, sweeps, priority |
| Market Structure | `pages/structure.html` | MSS/BOS/CHOCH/FVG/OB/Breakers, zoomable chart |
| Analytics | `pages/analytics.html` | Equity curve, winrate, PF, drawdown, returns |
| Settings | `pages/settings.html` | Theme, transparency, alerts, risk, AI sensitivity |

## Design language
- **Liquid Glass** — frosted transparency, layered depth, light refraction, cursor-tracking sheen, floating panels.
- **Palette** — obsidian, charcoal, graphite, gunmetal, silver glass; accents of moonlight, blood crimson, deep burgundy, cold violet, steel blue, brass gold (used sparingly).
- **Type** — Cinzel (monumental titles), Cormorant Garamond (serif voice), Inter (clean UI).
- **Motion** — ambient floating embers, breathing AI orb, animated candlesticks, ring gauges, reveal-on-scroll. All respect `prefers-reduced-motion`.

## Engine (`js/core.js`)
- `SANCTUM.Chart` — canvas candlestick engine with live-forming candle + liquidity/structure overlays
- `SANCTUM.line` / `SANCTUM.ring` — animated equity lines & gauges
- Ambient particle field, cathedral nav injected on every page, live clock + session

## Run
```bash
python3 -m http.server 8000   # → http://localhost:8000
```
Or open `index.html` directly.

## Notes
- Data shown is illustrative (synthetic) — wire real feeds into `SANCTUM.Chart`, the dossiers and tables.
- Not investment advice.
