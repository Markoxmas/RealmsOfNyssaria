# 004 — Initial navigation

**Commit:** `7960740` · Sun Jul 19, 2026 · *Initial navigation*

## What was done

App shell and routing for the main game areas.

- **React Router** — `router.tsx`, routes wired in `App.tsx`; path alias `@/` in Vite/TS.
- **`AppShell` + `MainNav`** — Responsive nav with `NavLinkItem`; items from `mainNavItems.ts`.
- **Placeholder pages** — Character, Tasks, Map, Inventory, Professions, Quests, Book of Knowledge (stub headings only).

## Outcome

Click-through navigation across v1 screen targets; each page ready for real content.
