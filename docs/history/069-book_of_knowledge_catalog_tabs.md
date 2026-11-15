# 069 — Book of Knowledge catalog tabs

**Commit:** `f08a50a` ·

## What was done

- **`src/lib/bookOfKnowledge/`** — Catalog builders (monsters, equipment, items, professions, quests), item sources index, location index, search helpers, quest tab routing, `?entry=` hrefs.
- **UI** — Six tabs with searchable lists and **detail pages** (`?tab=&entry=`); back to list; cross-links between tabs; map regions as list → detail.
- **Vitest** — One test file per `lib/bookOfKnowledge` module (434 total suite).
- **`docs/features/07-book-of-knowledge.md`** — List/detail UX and tab coverage.

## Outcome

The Book of Knowledge is a full config-backed encyclopedia with deep links that open the correct entry detail, not just the tab list.