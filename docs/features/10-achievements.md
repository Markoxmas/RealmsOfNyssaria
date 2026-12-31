# Achievements

Route: `/achievements`

- **Achievements** nav opens a page with an overall completion bar (unlocked count / total from config) and a scrollable list of achievement cards.
- Achievements are defined in `achievements.yaml` (id, name, description, category, criteria). The first criteria kind is **monster kills**: each entry names a `monsterId` and a `target` kill count.
- Lifetime monster kills from battle, dungeon, and boss combat (`battleKillsCompleted`) increment every matching achievement’s progress; reaching `target` marks that achievement complete (timestamps stored for unlock time).
- Each tier (e.g. 1 / 5 / 10 monkeys) is a separate achievement row with its own progress bar on the card.
- When an achievement completes, a **top-of-screen toast** (fade in, ~3 seconds visible, fade out) shows **Achievement unlocked** and the achievement name on any page.
- **Hide completed achievements** checkbox filters the list to incomplete entries only (page session; not saved to settings).