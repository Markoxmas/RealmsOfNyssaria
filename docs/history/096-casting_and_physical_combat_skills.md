# 096 — Casting and physical combat skills

**Commit:** `efa0cf8` · Fri Dec 25, 2026 · *Add combat skills simulation, battle HUD, and cooldown carry-over.*

## What was done

- **Loadout combat** — Queued fights use the five skill slots in priority order. Casting spells wait for cast time; physical attacks hit instantly and respect cooldown. `skills.yaml` `globalCooldownMs` (1000) spaces instant physical skills.
- **Event-by-event simulator** — `runBattleSimulation` schedules character and monster actions, emits `castStart` and hit events with `skillId`, and reconciles unfinished combat when the loadout changes.
- **Monster skills** — Monsters can list skill ids in config; the monkey uses Crushing Blow. Empty or non-combat loadouts still fall back to basic attacks.
- **Battle HUD** — Cast bar and five skill slots under the character on the battle page, with whole-second cooldown overlays driven from playback state.
- **Cooldown carry-over** — Skill and global cooldown timestamps persist across consecutive kills in the same battle or dungeon task (and when resuming in-progress fights).
- **Dev debug** — In development, each simulated fight logs a readable timeline plus raw events to the console.

## Outcome

Casting spells and physical attacks from the Skills loadout drive battle timing, damage, and the live battle UI. Cooldowns stay honest across multi-kill tasks. Later skill types can plug into the same simulator.