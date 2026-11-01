# 042 — Config and display of quests

**Commit:** `2b72f1e` · Sat Jul 26, 2026 · *Config and display of quests*

## What was done

Quest data and read-only quest UI (no progression yet).

- **`quests.yaml` + parser** — Quest definitions, assignments, rewards.
- **Quests pages** — List with sections/accordions; detail **`QuestPage`** with assignment and reward rows.
- **Router** — Quest list + per-quest routes; quest item type in items config.

## Outcome

Browse quests, objectives, and rewards from config; acceptance/completion logic came next.
