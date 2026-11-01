# 011 — Initial task profession activity UI

**Commit:** `2daf9fb` · Mon Jul 21, 2026 · *Initial task profession activity UI*

## What was done

First flow from map place → gathering activities (UI only, no global queue yet).

- **`PlaceTasksPage`** — Route for a place; lists profession activities available there.
- **Collectables config** — `collectables.yaml` + parser; items with duration/amounts.
- **UI** — `ActivityAccordion`, `CollectableAmountRow`, `ProfessionTaskForm`; duration formatting.
- **Map** — Place markers link into place tasks; map tiles can tie places to activities.

## Outcome

You could open a location and see/configure profession gather options; queuing lived in the next commit.
