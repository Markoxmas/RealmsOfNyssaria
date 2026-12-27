# 105 — Quest lore and story pages

**Commit:** `e8f52bb` · Sat Dec 26, 2026 · *Paged quest lore before objectives; read story on accepted quests.*

## What was done

- **`lore` in `quests.yaml`** — Array of pages; each page is ordered `{ text }` and/or `{ image }` blocks (`image` resolves to `public/assets/quests/<name>.png`).
- **Quest detail pager** — Lore pages first; final page is objectives (`description`), assignments, rewards, Accept/Complete. **Back / Next** and page counter at top.
- **Default page** — Available quests open lore page 1; ongoing and completed open the objectives page. **Read story** jumps to lore page 1 when a quest is accepted or finished.
- **Parser and tests** — `parseQuestLore`, default page helpers, lore included in Book of Knowledge search text.
- **Sample content** — Two lore pages (text only) for each shipped quest.
- **Plans** — Retired plan `004-quest-lore-and-story-pages.md`.

## Why

Separates story from the journal view so players read lore when discovering a quest and stay focused on tasks while it is active, with optional art via config.