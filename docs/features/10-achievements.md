# Achievements

Route: **Character** page → **Achievements** tab (`/character?tab=achievements`). There is no separate side-nav entry; `/achievements` redirects here.

- The **Achievements** tab shows an overall completion bar (unlocked count / total from config) and a scrollable list of achievement cards.
- Achievements are defined in `achievements.yaml` (id, name, description, category, criteria). An optional **`rewardItem`** (`id`, `amount`) references a configured item; after unlock, the card shows the item icon and a **Claim** button that adds the stack to inventory once (claim state is saved; the reward row then disappears).
- **Criteria kinds (v1):**
  - **Monster kills** — `monsterId`, `target`
  - **Specific item obtained** — `itemId`, `target`
  - **Item type obtained** — `itemType` (equipment, consumable, profession, quest, gem, enchantment, chest), `target`
  - **Profession level** — `professionId`, `target` (level)
  - **Profession gather units** — `professionId`, `target` (finished gather task units for that profession’s listed materials)
  - **Profession craft units** — `professionId`, `target` (finished craft units for that profession)
  - **Quest completed** — `questId`
  - **Map part quests completed** — `mapPartId` (all quests tagged with that `mapPartId` in `quests.yaml`)
- **Stats** in Redux track lifetime kill counts, per-item and per-item-type obtain totals, and profession gather/craft unit totals. Obtain totals are **not** reduced when you sell or consume items.
- **Requirements lists:** Most criteria support either a legacy single field (`monsterId` + `target`, etc.) or a **`requirements`** array. **All** entries in the array must be satisfied to unlock (multi-condition achievements show progress as conditions met, e.g. 1/2; single numeric thresholds still show fractional progress, e.g. 7/10 kills).
- **Monsters**, **Items**, **Professions**, **Quests**, and **Companions** tabs filter the list by criteria family.
- **Companions:** `petsOwnedCount`, `mountsOwnedCount`, `petsOwned` (list of `petId`), `mountsOwned` (list of `mountId`); evaluated from owned companions in Redux.
- Profession level and quest progress use live **professions** and **quests** state for display; unlocks sync on load and after gather, craft, or quest completion.
- Each tier (e.g. 1 / 5 / 10) is a separate achievement row with its own progress bar on the card.
- When an achievement completes, a **top-of-screen toast** (fade in, ~3 seconds visible, fade out) shows **Achievement unlocked** and the achievement name on any page.
- **Hide completed achievements** checkbox filters the list to incomplete entries only (page session; not saved to settings).