# 141 — Character page achievements tab

**Commit:** `827dcc6` · Thu Jan 1, 2027 · *Merge achievements into Character page tabs.*

## What was done

- **Character page** — Top-level **Character** and **Achievements** tabs (`CharacterPageTabBar`, `CharacterTabPanel`, `AchievementsTabPanel`); default tab is Character; achievements via `/character?tab=achievements`.
- **Navigation** — Removed **Achievements** from side nav; `/achievements` redirects to the Character achievements tab.
- **Plans** — Removed shipped plan 011 from `docs/plans/` and its README row.
- **Docs** — Updated feature docs, architecture, and `mainNavItems` tests.

## Outcome

Achievements live on the Character screen as the second tab; the sidebar is one item shorter and old achievement URLs still work via redirect.