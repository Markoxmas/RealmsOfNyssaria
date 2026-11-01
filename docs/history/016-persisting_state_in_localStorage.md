# 016 — Persisting state in localStorage

**Commit:** `297c3d4` · Mon Jul 21, 2026 · *Persisting state in localStorage*

## What was done

Save and restore progress across reloads.

- **`PersistedState`** — Snapshot shape: map position (`row`/`col`) + task queue `items`.
- **Middleware** — `createPersistMiddleware` loads on init, saves on store updates; `persistEnabled` toggle.
- **Helpers** — `loadPersistedState`, `savePersistedState`, `isPersistedState` validation, storage key constant.
- **`store.ts`** — Wired persistence around existing reducers.

## Outcome

Map location and queued gather tasks survive browser refresh (local single-player save).
