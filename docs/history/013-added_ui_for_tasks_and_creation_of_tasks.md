# 013 — Added UI for tasks and creation of tasks

**Commit:** `3407992` · Mon Jul 21, 2026 · *Added UI for tasks and creation of tasks*

## What was done

Global task queue: config, Redux, and Tasks screen.

- **`tasksSlice`** — `gatherQueued` builds timed gather tasks chained end-to-end.
- **Lib** — `buildGatherTasks`, progress/countdown/completion formatters; professions + collectables parsers; group by profession.
- **Config** — `professions.yaml` / `professions.ts`.
- **UI** — `TasksPage` with `TaskQueueItem` + `TaskProgressBar`; form on `PlaceTasksPage` dispatches queue actions.
- **Types** — `GatherTask`, progress, profession/collectable group types.

## Outcome

Queue gather jobs from a place; see running/upcoming tasks with progress on the Tasks page.
