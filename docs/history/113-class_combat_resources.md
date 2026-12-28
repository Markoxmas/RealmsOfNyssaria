# 113 — Class combat resources

**Commit:** `0e3fce7` · Mon Dec 28, 2026 · *Add per-class combat resources, skill costs, and battle HUD bars.*

## What was done

- **`classes.yaml`** — Each class defines `combatResource` (MP, rage, energy) with `barColor` hex and `baseMax: 100`.
- **Character & battle sim** — `resource` / `totalResource` scale with primary attribute and level; level-up refills the pool like HP. Skills use `resourceCost` (default 1). Planning still requires enough resource; spending happens when hits, DoT/buff applies, or channel ticks land—not on cast start.
- **Playback** — Resource on the battle HUD replays from events and ignores `castStart` snapshots so the bar does not briefly “regen” during the next cast.
- **HUD** — `CharacterResourceBar` under HP on Character and Battle pages; EXP bar is yellow. Loadout slots show reuse cooldown only (not active DoT/buff duration).
- **Plans & docs** — Removed shipped plans `002` and `007`; trimmed plan `006`; updated feature docs.

## Outcome

Mage fights spend MP (blue), warriors rage (brown), rangers energy (orange). Default skill cost is 1 so rotations stay affordable in testing. DoT and buff timers stay on combatant effect icons, not on loadout slots.