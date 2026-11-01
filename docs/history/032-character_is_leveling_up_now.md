# 032 — Character is leveling up now

**Commit:** `6fd81f6` · Fri Jul 25, 2026 · *Character is leveling up now*

## What was done

XP from kills and live HP/level during battles.

- **Exp** — `applyExpGain`, **`expRequiredForLevel`**; monsters grant XP in config.
- **`BattleCharacterSync`** — Applies battle progress to character HP/XP while tasks run.
- **UI** — **`CharacterExpBar`**; combatant status shows level-related info.
- **Battle** — Live character combat state for viewer; kill completion tracking on tasks.

## Outcome

Repeated monster tasks level the character; battle page reflects changing combat state.
