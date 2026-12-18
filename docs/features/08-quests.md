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

- User sees **title**, **story/description** text, **assignments**, **rewards** (items and quest EXP).
- User can navigate **back to the quest list**.

## Accept and complete

- On an **available** quest, user can **Accept** to start tracking it (moves to Ongoing).
- On an **ongoing** quest, user can **Complete** when **all assignments** are satisfied (button disabled until then).
- Completing applies **rewards** and marks the quest completed.

## Assignments and progress

- Each assignment shows **description** and numeric progress **current / required**.
- Progress updates as the player plays (kills, gathers, crafts, inventory counts — depending on assignment type).

## Create task (ongoing quests)

- For each assignment while the quest is ongoing, user can **Create task** when the game rules allow it (enough HP, materials, profession level, etc.); button is disabled when not.
- Creating a task **queues work on the Tasks screen** and navigates there. Assignment types supported today:
  - **Kill** — battle task for the target monster (remaining count).
  - **Gather** — gather task for a profession item (remaining count).
  - **Craft** — craft task for a recipe (up to remaining count and material limits).
  - **Collect** — battle task that farms drops until enough **quest items** are in inventory.

## Completed quests

- User can open **completed** quests from the list and read title, description, assignments, and rewards.
- User sees **Completed** status on the quest detail page.
