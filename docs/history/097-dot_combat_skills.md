# 097 — DoT combat skills

**Commit:** `505d622` · Fri Dec 25, 2026 · *Add damage-over-time skills to combat and the battle HUD.*

## What was done

- **DoT rotation** — Loadout DoTs apply instantly, trigger the 1s global cooldown, and are skipped while they are still ticking on the target. Slot priority still applies, so a DoT in a later slot waits until earlier skills are unavailable.
- **Ticks** — A DoT with duration and `tickCount` deals damage at even intervals, with the last tick at the end of the duration. Other skills can be used while it ticks. The next monster starts without the previous DoT, so the skill can be applied again.
- **Battle HUD** — The afflicted combatant shows the DoT icon and remaining seconds. The matching loadout slot also counts down while the DoT is active.
- **Resume** — Mid-fight reconcile restores remaining DoT ticks from the event timeline.

## Outcome

Ignite, Rend, and other config DoTs now work in queued fights alongside casting spells and physical attacks, and the battle page shows which DoTs are still ticking.
