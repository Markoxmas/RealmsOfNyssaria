# 084 — Character map location and marker

**Commit:** · Mon Dec 14, 2026 · *Track character tile on the map and show a green position dot.*

## What was done

- **`Character.mapLocation`** — `partId` plus **tile row/col** within that part; default **Palm Forest** on **verdant-marches** (2, 3).
- **Map UI** — **green dot** on the part view when the character is in the part you are browsing (separate from red place markers).
- **Selector** — `selectCharacterMapLocation`; tests for default spawn aligned with config.