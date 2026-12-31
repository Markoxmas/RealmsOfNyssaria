# 134 — Monster kill achievements page and unlock toasts

**Commit:** `c9130e5` · Thu Dec 31, 2026 · *Add config-driven monster kill achievements with unlock toasts.*

## What was done

- **Nav & route** — **Achievements** in main nav (`/achievements`); feature docs renumbered for menu order (`10-achievements` … `13-settings`).
- **Config** — `achievements.yaml` with `monsterKills` criteria (`monsterId`, `target`); sample tiers for monkey, pirate, and dungeon guardian.
- **Runtime** — `achievements` Redux slice with lifetime kill counters and unlock timestamps; hooks `battleKillsCompleted` (including `grantedAtMs`); save persistence for progress only.
- **UI** — Overall completion bar, achievement cards with per-row progress, **Hide completed achievements** checkbox.
- **Toasts** — `AchievementUnlockToastHost` in `AppShell`: fade in, 3s display, fade out; queued for multiple unlocks on any screen.
- **Tests** — Parser, kill application, slice, nav, and store coverage.

## Outcome

Players track monster-kill milestones from the Achievements page; kills in combat advance all matching tiers, completed entries show unlock toasts app-wide, and the list can hide finished achievements.