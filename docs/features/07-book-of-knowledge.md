# Book of Knowledge

Route: `/book-of-knowledge` (optional `?tab=` query).

- User sees the **Book of Knowledge** title and short description.
- **Tabs:** Map, Monsters, Equipment, Items, Professions, Quests (tabs switch via `?tab=`; invalid values fall back to Map).
- **Map tab (complete):**
  - Regions from map config, sorted **alphabetically by region name**.
  - **Search** filters regions by region name, place names, monsters, dungeons, bosses, gather items, professions, and related quest titles.
  - Each region expands/collapses; shows map grid position and place count.
  - Each named place lists gathering (profession + item links), monster battles, boss, dungeons, **related quests** (kill/gather/collect objectives tied to that place), and **Open on map** → place task screen.
  - Cross-links use Book of Knowledge anchors for future catalog tabs (`?tab=monsters#id`, etc.) and `/quests/:id` for quest detail.
- **Other tabs:** placeholder copy until those catalogs ship.
