# 070 — Hide scrollbars while scrolling

**Commit:** `eb5decf` · Sun Nov 15, 2026 · *Hide scrollbars on app scroll areas while keeping scroll behavior.*

## What was done

- **`src/index.css`** — Shared Tailwind `scrollbar-hidden` utility (Firefox `scrollbar-width` + WebKit scrollbar).
- **`AppShell`** — Main content scroll area uses `scrollbar-hidden` so all routes scroll without a visible bar.
- **`MainNav`**, **`EquipItemModal`**, **Map builder palette** — Same utility on other `overflow-auto` regions.

## Outcome

Pages and modals still scroll, but scrollbars no longer show on the right (or on horizontal mobile nav).