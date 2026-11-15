# 068 — Book of Knowledge map tab

**Commit:** 74c71a7 ·

## What was done

- **`src/lib/bookOfKnowledge/`** — Build map region guides from config, filter search, quest/place linking, tab URL helpers.
- **`src/components/bookOfKnowledge/`** — Tab bar, Map tab (search + collapsible regions), place cards with cross-links.
- **`BookOfKnowledgePage`** — Six tabs; Map tab live; other tabs show coming-soon copy.
- **Tests** — Vitest coverage for build/filter/quest-link helpers.
- **Docs** — `docs/features/07-book-of-knowledge.md`, architecture nav/components notes.
- **Agent policy** — Stricter “review before commit” defaults in `AGENTS.md`, implement-feature / commit-history skills, and `.cursor/rules/no-commit-without-explicit-request.mdc`.

## Outcome

Players can browse alphabetical map regions, search, and expand places to see activities, dungeons, bosses, and related quests with links to the map and future catalog tabs.
