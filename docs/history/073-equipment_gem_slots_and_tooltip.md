# 073 — Equipment gem slots and tooltip display

**Commit:** · Sat Dec 12, 2026 · *Add equipment gem slots, socketed gems in config, and gem bonus lines on tooltips.*

## What was done

- **Schema** — `gemSlots` (0–3) and `gems` (gem item ids) on equipment items; parser validation and default equipment YAML updated with sample sockets.
- **Tooltips** — Equipment hover shows one line per socket (violet stat bonus or `<empty>`); gem bonuses use percent display for fractional stats and `characterBonusStatLabel` for names (e.g. Critical Damage).
- **Tests** — Equipment parser and tooltip tests; test item loader uses default equipment YAML for gem fields.

## Outcome

Gear can declare sockets and pre-socketed gems in config (visible in dev starter inventory). Tooltips explain socket contents by stat, not gem item name. Runtime socketing and stat application on the character are not implemented yet.