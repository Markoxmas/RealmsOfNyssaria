# Book of Knowledge

Route: `/book-of-knowledge` (optional `?tab=` and `?entry=`).

- User sees the **Book of Knowledge** title and short description.
- **Tabs:** Map, Monsters, Equipment, Items, Professions, Quests (`?tab=`; invalid values fall back to Map).
- **List + detail:** each tab shows a searchable alphabetical **list**; choosing a row opens that entry’s **detail page** (`?tab=…&entry=…`). **← Back to list** clears `entry` and returns to the list (search state is kept while you stay on the tab).
- **Cross-links** between tabs use the same `entry` query so linked monsters, items, quests, regions, and craft recipes open their detail page.
- **Map** — Regions and places with activities (unchanged from first delivery).
- **Monsters** — Level, HP, ATK, speed, gold, exp, boss respawn interval (e.g. every 1 hour), **map locations** (with link to place), **drops** with rates and item/equipment links.
- **Equipment** — Rarity, tier, slot, stats, class/level reqs, **monster drops** (rate) and **quest rewards**.
- **Items** — Profession and quest items; gather stats when applicable; sources: gather places, monster drops, crafts, quest rewards (all cross-linked).
- **Professions** — Kind, leveling curve, gather item list or **recipes** (materials, outputs, time, exp).
- **Quests** — Lore story text (when configured), objectives with links to monsters/items/professions/recipes, rewards, link to live quest page.
