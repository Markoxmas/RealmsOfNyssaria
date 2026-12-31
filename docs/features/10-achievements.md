# Achievements

Route: `/achievements`

- **Achievements** nav opens a page with an overall completion bar (unlocked count / total from config) and a scrollable list of achievement cards.
- Achievements are defined in `achievements.yaml` (id, name, description, category, criteria). Criteria kinds: **monster kills** (`monsterId`, `target`) and **items obtained** (`itemId`, `target`).
- **Stats** in Redux track lifetime `monsterKillCountsByMonsterId` and `itemObtainCountsByItemId` (obtain totals are **not** reduced when you sell or consume items).
- Monster kills update from battle, dungeon, and boss combat (`battleKillsCompleted`). Item obtains update when items enter inventory from gather, craft, loot, quests, shops, pet claim, and similar (`achievementItemsObtained` via inventory listeners).
- **Monsters** and **Items** tabs filter the list by criteria type.
- Each tier (e.g. 1 / 5 / 10 monkeys) is a separate achievement row with its own progress bar on the card.
- When an achievement completes, a **top-of-screen toast** (fade in, ~3 seconds visible, fade out) shows **Achievement unlocked** and the achievement name on any page.
- **Hide completed achievements** checkbox filters the list to incomplete entries only (page session; not saved to settings).