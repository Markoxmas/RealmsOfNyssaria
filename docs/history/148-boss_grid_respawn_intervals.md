# 148 — Boss grid-aligned respawn intervals

**Commit:** `5712be5` · Fri Jan 1, 2027 · *Align boss respawn to grid intervals and refresh map/plan docs.*

## What was done

- **`game.yaml`** — `scheduling.rootDay: '2026-12-31'` (local midnight anchor for interval grids).
- **Boss config** — `respawnInterval` on boss monsters (`unit: hour | day`, positive `amount`); dragon set to every **1 hour**.
- **Runtime** — Redux tracks **last credited interval index** per boss; kill credits use **fight `startedAt`**, not kill timestamp; countdown is time until the **next interval boundary**.
- **Lib** — Interval index / remaining-ms helpers; save migration drops legacy `availableAtById` cooldowns.
- **Docs** — [04-map.md](../features/04-map.md), v1-plans, raids plan cross-link; Book of Knowledge shows interval labels.
- **Skills UI** — Learned-skills grid directly under loadout; consumables third row ([02-skills.md](../features/02-skills.md)).
- **Plans** — Rewrote [007](../plans/007-gear-progression-expansion.md); added [009 raids](../plans/009-raids.md) and [010 world overview](../plans/010-world-map-overview.md); removed shipped reputation plan 012.

## Outcome

Boss farming aligns to clock boundaries (e.g. kill at 1:35 → available at 2:00). Fights that **start** before a boundary but finish after it count for the earlier interval, so players can engage again immediately in the new window without rush-clicking at reset. Map/plan docs and Skills layout updates ship in the same commit.