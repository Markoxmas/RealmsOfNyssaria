# 125 — Transferable DoTs and debuffs across kills

**Commit:** `28ff4c8` · Tue Dec 29, 2026 · *Add transferToNextTarget for DoTs and enemy debuffs in multi-kill combat.*

## What was done

- **`skills.yaml`** — Optional **`transferToNextTarget: true`** on DoTs and **enemy** buffs (header documented); **Ignite** enabled for testing.
- **Battle sim** — On a win, flagged effects keep remaining duration/ticks and seed the next monster; non-flagged DoTs and debuffs still clear on kill; carry is discarded on player death.
- **Chaining** — `BattleSkillRuntimeState` stores `transferableDots` / `transferableMonsterBuffs`; task and dungeon sim, resume, and event replay align with carry (including DoT seed at fight start).
- **UI** — DoT playback rebuilt from active dot state so carried ignite shows on the next target.
- **Tests** — Parser, ignite carry, rend re-apply, and buff-chain coverage.
- **Docs** — `docs/features/02-skills.md` updated; shipped **plan 006** removed.

## Outcome

Multi-kill battle queues behave like affliction-style kits: configured curses and DoTs slide to the next pack without wasting globals re-applying, while burst DoTs stay per-target unless flagged in YAML.