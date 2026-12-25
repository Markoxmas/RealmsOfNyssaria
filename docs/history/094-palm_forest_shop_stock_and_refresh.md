# 094 — Palm Forest shop stock and refresh

**Commit:** `513ed49` · Fri Dec 25, 2026 · *Add Palm Forest shop stock, refresh rules, and shop view.*

## What was done

- **`shops.yaml`** — Parser and checks for merchant name, slot grid, daily/weekly/monthly refresh, and per-slot item probabilities that sum to 1.
- **Palm Forest** — Daily shop `palm-forest-trader` (Sela of the Palms), 2×3 slots, linked from the Verdant Marches place tile.
- **Shop state** — Redux stock per place, calendar refresh, and persistence when saves are enabled.
- **UI** — Shop option on the place screen, shop grid, and a temporary **Force refresh shop** button.

## Outcome

Palm Forest shows a merchant shop whose stock rolls from config probabilities and can be force-refreshed. Buying is not wired yet.
