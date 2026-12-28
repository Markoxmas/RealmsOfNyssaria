# 116 — Full save persistence

**Commit:** `515b97b` · Mon Dec 28, 2026 · *Persist character, inventory, and professions; remove plan 005.*

## What was done

- **`PersistedState`** — `character`, `inventory`, and `professions` snapshots (optional in older saves); `schemaVersion`; `buildPersistedStateSnapshot` for middleware saves.
- **`lib/persist/`** — Item/character validators, `sanitizePersistedCharacter` (drop bad gear, recompute combat stats), `sanitizePersistedInventory` (slot count, unknown ids), `sanitizePersistedProfessions` (merge with config).
- **`store.ts`** — Preloads character, inventory, and professions when present in save; `persistEnabled` still defaults `false` for dev refresh.
- **Tests** — Persist round-trip and store hydration coverage; legacy saves without new keys still load.
- **Docs** — [01-character](../features/01-character.md), [05-inventory](../features/05-inventory.md), [07-professions](../features/07-professions.md), [architecture](../architecture.md); removed shipped plan `005`; renamed plan `009` to `009-combat-death-and-resurrection.md`.

## Outcome

Flipping `persistEnabled` to `true` now keeps hero progress, bag, and profession levels across reloads alongside the queue, skills, settings, and meta slices already persisted.