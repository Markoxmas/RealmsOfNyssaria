# Quests

Routes: `/quests`, `/quests/:questId`.

## Quest list

- User sees three **accordion sections**:
  - **Ongoing** — accepted quests in progress.
  - **Available** — quests not yet accepted.
  - **Completed** — finished quests.
- Each section shows a **count** and lists quest titles, or an empty message.
- User **opens a quest** from any list to see details.

## Quest detail

- User sees **title**, optional **paged lore** (story), then **description** (objectives blurb), **assignments**, and **rewards** (items and quest EXP).
- When a quest defines **`lore`** in config, the detail view is split into pages:
  - **Lore pages** — ordered **text** paragraphs and optional **images** per page.
  - **Objectives page** — same as before: `description` paragraphs, assignments, rewards, and actions (Accept / Complete).
- A **pager** at the top shows **Back**, **Next**, and **Page X of Y** when there is more than one page.
- **Available** quests default to **lore page 1** (or the objectives page if there is no lore).
- **Ongoing** and **completed** quests default to the **objectives page**.
- On an ongoing or completed quest, **Read story** returns to lore page 1.
- User can navigate **back to the quest list** from any page.

## Accept and complete

- On an **available** quest, user steps through lore (if any), then uses **Next** to reach the objectives page and **Accept** to start tracking (moves to Ongoing).
- On an **ongoing** quest, user can **Complete** when **all assignments** are satisfied (button disabled until then).
- Completing applies **rewards** and marks the quest completed.

## Assignments and progress

- Each assignment shows **description** and numeric progress **current / required**.
- Progress updates as the player plays (kills, gathers, crafts, inventory counts — depending on assignment type).

## Create task (ongoing quests)

- For each assignment while the quest is ongoing, user can **Create task** when the game rules allow it (enough HP, materials, profession level, etc.); button is disabled when not.
- Creating a task **queues work on the Tasks screen** and navigates there. When the assignment’s map place is not where the character is (or will be after the current queue), a **travel task** is inserted first—same as starting the activity from the map. Assignment types supported today:
  - **Kill** — battle task for the target monster (remaining count).
  - **Gather** — gather task for a profession item (remaining count).
  - **Craft** — craft task for a recipe (up to remaining count and material limits).
  - **Collect** — battle task that farms drops until enough **quest items** are in inventory.

## Completed quests

- User can open **completed** quests from the list and read lore (via pager or **Read story**), objectives, assignments, and rewards.
- User sees **Completed** status on the quest detail page.