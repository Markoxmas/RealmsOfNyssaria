# Skills

Route: `/skills`.

## Overview

- User can open **Skills** from the main menu (sidebar and bottom nav).
- The page shows a **five-slot loadout** at the top and an **icon grid** of every skill from **`skills.yaml`**.
- Hovering a skill icon shows a **tooltip** with type, timing, damage scaling, ticks, or buff stats.

## Loadout

- User can **drag** a skill from the catalog into the loadout bar or onto a specific slot.
- New skills from the catalog fill the **leftmost empty slot** when dropped on the bar.
- A skill appears only **once** in the loadout; placing it again moves it to the new slot.
- User can **drag between slots** to reorder: dropping on an empty slot moves the skill; dropping on a filled slot **swaps** the two skills.
- Loadout choices are stored in Redux for this session (not persisted across reload yet).

## Combat

- Skills and loadout are **not used in battle** yet.
