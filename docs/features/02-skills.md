# Skills

Route: `/skills`.

## Overview

- User can open **Skills** from the main menu (sidebar and bottom nav).
- The page shows a **five-slot loadout** at the top and an **icon grid** of every skill from **`skills.yaml`**.
- Hovering a skill icon shows a **tooltip** with type, timing, damage scaling, ticks, buff stats, and any **on-use proc** lines (chance to apply another skill).

## Loadout

- User can **drag** a skill from the catalog into the loadout bar or onto a specific slot.
- New skills from the catalog fill the **leftmost empty slot** when dropped on the bar.
- A skill appears only **once** in the loadout; placing it again moves it to the new slot.
- User can **drag between slots** to reorder: dropping on an empty slot moves the skill; dropping on a filled slot **swaps** the two skills.
- Loadout choices live in Redux and are **saved to `localStorage`** with map, tasks, quests, and other slices when **`persistEnabled`** is `true` in `src/app/persistEnabled.ts`. Unknown or removed skill ids are dropped on load; duplicates keep the first slot only.

## Combat

- Queued fights use the current loadout. **Slot 1** is tried first, then slot 2, and so on.
- **Casting spells** wait for their cast time, then deal damage. A cooldown of 0 lets the same spell start again as soon as the cast finishes.
- **Physical attacks** deal damage immediately and then start that skill’s cooldown.
- **Casting spells** and **physical attacks** may define **`onUseTriggers`** in config: each trigger has a **chance**, a **skill id** (DoT or buff/debuff only), and **target** (`self` or `enemy`). On each use, after the hit lands, the sim rolls each trigger; successes apply the referenced skill instantly (no extra cast time, loadout cooldown, or GCD). Procced DoTs and debuffs follow the same stacking rules as loadout applies. Tooltips show proc chances on the primary skill.
- After a physical attack, a DoT apply, or a buff apply, a **1 second global cooldown** blocks the next skill so several instant skills cannot fire at once.
- If the priority skill is on cooldown, the next ready slot is used.
- Skill cooldowns and the global cooldown carry over to the next kill in the same battle task.
- Combat currently uses **casting spells**, **physical attacks**, **DoTs**, **channeling spells**, and **buffs** from the loadout.
- **DoTs** apply instantly and deal no damage on apply. They tick `tickCount` times across `duration` (for example 4 ticks over 4000 ms land at 1000, 2000, 3000, and 4000). Other skills can be used while a DoT is ticking.
- A DoT is not reapplied while it is still on the target. After it expires, or when a new monster starts, the loadout can apply it again.
- **Channeling spells** start like casts and keep the caster busy for the full channel duration. Damage ticks `tickCount` times across `duration`, with the last tick at the end of the channel. Other skills cannot start while a channel is active. A cooldown of 0 lets the same channel start again as soon as it finishes; a longer cooldown is respected.
- If the monster dies mid-channel, remaining ticks stop and the next kill can start a new action.
- **Buffs** apply instantly and deal no damage. They change the listed stats on the caster (`affected: self`) or the opponent (`affected: enemy`) for `duration`. Flat amounts add or subtract; fractional amounts between -1 and 1 are percent changes. Other skills can be used while a buff is active.
- A buff is not reapplied while it is still active. After it expires, the loadout can apply it again. A self-buff stays on the character for the next kill in the same task. An enemy buff or debuff ends when that monster dies and must be applied again on the next monster.
- If the loadout has no casting spell, physical attack, DoT, channeling spell, or buff, the character still uses basic attacks on the normal attack interval.
- Changing the loadout while a fight is queued or running re-simulates unfinished combat with the new skills.
- The battle page shows the loadout under the character, with a live cast bar (spell name above the bar), cooldown countdowns on the skill icons, and the same hover tooltips as the Skills catalog on loadout slots and active effect icons. The cast bar is hidden when idle but keeps its space so the layout stays stable. Casting spells fill the bar; channeling spells drain it from full to empty. DoTs and buffs on each combatant share one icon row. An active DoT or buff also shows its remaining seconds on the matching slot.
- Active DoTs and buffs appear as small icons with a remaining-seconds timer on the afflicted combatant.
