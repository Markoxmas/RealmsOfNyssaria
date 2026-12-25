# 099 — Buff combat skills

**Commit:** `6d333c7` · Sat Dec 26, 2026 · *Add buff skills to combat and the battle HUD.*

## What was done

- **Buff rotation** — Loadout buffs apply instantly, trigger the 1s global cooldown, and are skipped while they are still active. Slot priority still applies, so a buff in a later slot waits until earlier skills are unavailable.
- **Stat changes** — A buff modifies the listed stats on the caster or the opponent for its duration. Flat amounts add or subtract; fractional amounts are percent changes. Self-buffs stay on the character for the next kill. Enemy buffs end with that monster and are applied again on the next one.
- **Battle HUD** — The buffed combatant shows the buff icon and remaining seconds. The matching loadout slot also counts down while the buff is active.
- **Resume** — Mid-fight reconcile restores remaining buffs from the event timeline, including self-buffs that carried over from the previous kill.

## Outcome

Battle Shout, Marksman's Focus, Curse of Weakness, and other config buffs now work in queued fights alongside the other skill types, and the battle page shows which buffs are still active.
