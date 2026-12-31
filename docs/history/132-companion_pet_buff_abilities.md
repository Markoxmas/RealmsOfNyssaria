# 132 — Companion pet abilities and activatable buffs

**Commit:** `e80d6ef` · 2026-12-31 · *Pet ability config, activate buffs, character and battle icons.*

## What was done

- **Pets config** — Replaced single `ability` with up to three **`abilities`** (buff with `bonuses` / `ratings`, or collect); three sample buffs on Ember Kit, Crystal Wisp, Starling Familiar.
- **Redux** — `activeBuffAbilityKeys`, `petBuffAbilityToggled`; stat merge via `getCharacterExtraCombatContributions` and combat-stats recalc listener.
- **UI** — Ability rows with Activate/Deactivate; buff icons on Character and Battle; downward hover tooltips.
- **Character stats** — Restored **Attack speed** row on the stats table.
- **Assets** — `buff-ember-surge.png`, `buff-arcane-haste.png`, `buff-guard-song.png` under `public/assets/pets/`.
- **Persistence** — Sanitize `activeBuffAbilityKeys` with loadout; tests for parse, contributions, and slice toggle.