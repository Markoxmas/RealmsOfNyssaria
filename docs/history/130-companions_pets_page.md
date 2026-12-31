# 130 — Companions page with pets UI

**Commit:** `f8de358` · 2026-12-31 · *Add Companions page with pets loadout and mounts tab.*

## What was done

- **Navigation** — Side menu **Companions** at `/companions`; `/mounts` redirects.
- **Pets** — `pets.yaml` (five pets), loader, Redux slice (`ownedPetIds`, three-slot `loadout`), drag-and-drop UI (roster left, slots top-right, detail below).
- **Pet preview** — Click a pet in the list or in an active slot to show ability and description; pet PNG assets under `public/assets/pets/`.
- **Mounts** — Existing catalog moved to **Mounts** tab on the same page.
- **Persistence** — Optional `pets` block in saved state (ownership + loadout).
- **Tests** — Config parse, asset URL, loadout drop, slice, loader, nav route; test store `combineReducers` typing fix.