# Skills

Route: `/skills`.

## Overview

- User can open **Skills** from the main menu (sidebar and bottom nav).
- The page has two tabs: **Skill tree** and **Skills**.
- Hovering a skill icon shows a **tooltip** with type, timing, damage scaling, ticks, buff stats, and any **on-use proc** lines (chance to apply another skill).
- Combat skills spend **class resource** when the effect **lands** (cast finish, hit, DoT/buff apply, or first channel tick), not when the cast bar starts. The sim still requires enough resource before it begins the cast.

## Skill tree

- The **Skill tree** tab first asks you to **choose a subclass** for your class. Mage options are **Dark Mage** and **Elemental Mage**. After you pick one, that subclass tree from **`skillTrees.yaml`** is shown. The choice cannot be changed yet.
- With **`starterMageCombatReadyEnabled`** (`src/app/starterMageCombatReadyEnabled.ts`, default `true`), a fresh **mage** starts as **Dark Mage** with **Arcane Bolt** already learned and placed in loadout slot 1.
- **Dark Mage** keeps the existing testing tree (all of the original combat skills, Critical Power, and the Arcane Bolt upgrade). **Arcane Bolt** is the root node at the top of the tree. Other subclasses have a small tree of **four** example skills.
- Nodes are skill icons linked by arrows. Unlearned nodes stay dark. A learned node lights up and shows its current rank in the bottom-right corner.
- Hovering a node that still needs a parent shows **Requires** plus that parent skill name in red.
- An **upgrade** node uses the same icon as the skill it upgrades. Its tooltip describes the upgrade. Learning it replaces the base skill with the upgraded skill in the known catalog and in any loadout slot that held the base skill.
- Arcane Bolt starts as a cast with no proc. After Blizzard, the Arcane Bolt upgrade gives it a **50% chance to Ignite**.
- A **stat-bonus** node can take several points. Each click spends one point and raises the rank. The Critical Power node uses the `powerUp` icon, accepts **5** points, and each point adds **+10% crit rate** and **+20% crit damage**.
- The character has **one skill point per level**, including level 1. Unspent points are shown on the tree.
- With **`starterSkillPointsEnabled`** (`src/app/starterSkillPointsEnabled.ts`, default `true`), a fresh character starts with **20 skill points**. Level-ups still add one more point. Set the flag to `false` for a normal start.
- Clicking an available node spends one point. Multi-rank nodes stay clickable until they reach max rank. Locked nodes cannot be clicked.
- Spending a skill-tree point recalculates character combat stats and re-simulates unfinished fighting tasks, the same way equipping gear does.
- Leveling up grants another skill point, which can unlock the next skills in the tree.

## Skills tab

- The **Skills** tab shows the **five-slot loadout**, an icon grid of **learned** skills only (directly under the loadout for drag-and-drop), then **three consumable slots** below that. Skills from other subclass trees do not appear.
- Skills that have not been unlocked in the tree do not appear in the catalog and cannot be placed in the loadout.

## Loadout

- User can **drag** a learned skill from the catalog into the loadout bar or onto a specific slot.
- New skills from the catalog fill the **leftmost empty slot** when dropped on the bar.
- A skill appears only **once** in the loadout; placing it again moves it to the new slot.
- User can **drag between slots** to reorder: dropping on an empty slot moves the skill; dropping on a filled slot **swaps** the two skills.
- Loadout choices and skill-tree ranks live in Redux and are **saved to `localStorage`** with map, tasks, quests, and other slices when **`persistEnabled`** is `true` in `src/app/persistEnabled.ts`. Unknown or unlearned skill ids are dropped on load; duplicates keep the first slot only.

## Consumable slots

- Three slots under the skill loadout hold **which consumable item** (food or potion) you want available in fights. Slots store the item **template id**; inventory is not reduced when you assign them.
- A fresh game defaults slot 1 to **Hearty Meal** (500 HP) and slot 2 to **Mana Flask** (500 MP); slot 3 is empty.
- Empty slots show **+**. Filled slots show the item icon and a **count** of how many you have in inventory for that item (summed across stacks). Clicking a slot opens a picker listing **consumables in your inventory** (same pattern as equipment). You can **Equip** a selection or **Unequip** the current choice.
- Changing consumable slots or **Settings** auto-use thresholds re-simulates unfinished combat in the task queue.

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
- A DoT is not reapplied while it is still on the target. After it expires, the loadout can apply it again. Skills with **`transferToNextTarget: true`** in config keep their remaining duration and tick schedule on the **next monster** in a multi-kill chain (other DoTs still clear when a kill ends).
- **Channeling spells** start like casts and keep the caster busy for the full channel duration. Damage ticks `tickCount` times across `duration`, with the last tick at the end of the channel. Other skills cannot start while a channel is active. A cooldown of 0 lets the same channel start again as soon as it finishes; a longer cooldown is respected.
- If the monster dies mid-channel, remaining ticks stop and the next kill can start a new action.
- **Buffs** apply instantly and deal no damage. They change the listed stats on the caster (`affected: self`) or the opponent (`affected: enemy`) for `duration`. Flat amounts add or subtract; fractional amounts between -1 and 1 are percent changes. Other skills can be used while a buff is active.
- A buff is not reapplied while it is still active. After it expires, the loadout can apply it again. A self-buff stays on the character for the next kill in the same task. An enemy buff or debuff ends when that monster dies and must be applied again on the next monster.
- Combat uses **skills only**; there is no basic attack. Fights need at least one usable skill in the loadout (and monsters need configured skill ids).
- Changing the loadout while a fight is queued or running re-simulates unfinished combat with the new skills.
- The battle page shows the loadout under the character, with a live cast bar (spell name above the bar), reuse-cooldown countdowns on skills that have a cooldown, and the same hover tooltips as the Skills catalog on loadout slots and active effect icons. The cast bar is hidden when idle but keeps its space so the layout stays stable. Casting spells fill the bar; channeling spells drain it from full to empty. DoTs and buffs on each combatant share one icon row with remaining duration shown there only.
- Active DoTs and buffs appear as small icons with a remaining-seconds timer on the afflicted combatant.
