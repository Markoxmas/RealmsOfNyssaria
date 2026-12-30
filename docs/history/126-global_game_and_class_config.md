# 126 — Global game config and class baselines

**Commit:** `816be2a` · Wed Dec 30, 2026 · *Centralize character leveling and class baselines in YAML with max level 120.*

## What was done

- **`game.yaml`** — **`character.leveling`**: `maxLevel` **120**, `baseExp`, `expConst`; **`inventory.slotCount`**: 100; travel section unchanged. Leveling curve read at runtime in EXP gain and UI.
- **`classes.yaml`** — Per-class **`starting`** (attributes + combat scalars) and **`levelUp`** (`primaryAttributeGrowth` / `secondaryAttributeGrowth`); YAML merge anchor shared across classes for now.
- **Level cap** — `applyExpGain` stops level-ups at `maxLevel`; Character and Battle screens hide the EXP progress bar at cap (level label only).
- **Crit / atk speed** — Effective values capped at **100%** in combat stat recalculation (not configurable).
- **Removed** hardcoded `startingAttributeValue`, `primaryAttributeGrowth`, and `secondaryAttributeGrowth` modules; **`starterInventoryEnabled`** dev path unchanged (0 gold / empty inventory in production path).
- **Dev** — Optional **`starterNearMaxLevelEnabled`** (off by default) can start at level 119 with EXP tuned for monkey-kill max-level testing.

## Outcome

Balance tuning for global progression and class baselines is YAML-driven without editing `createInitialCharacter` constants.