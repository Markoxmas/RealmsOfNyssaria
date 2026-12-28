# 005 — Full save persistence

**Status:** Not implemented

## Problem (today)

Persistence is **opt-in** via `persistEnabled` in `src/app/persistEnabled.ts`. When it is `true`, only a **partial** snapshot is written to `localStorage` (`nyssaria:persisted-state:v1`):

| Slice | Persisted today | Notes |
| --- | --- | --- |
| `map` | Yes | **UI only** — which tile is selected in the map viewer (`row` / `col`), not world position |
| `tasks` | Yes | Queue items + `combatProfileFingerprint` |
| `quests` | Yes | Per-quest status and kill/collect progress |
| `bosses` | Yes | Respawn / availability timestamps |
| `shops` | Yes | Rolled stock + `lastRefreshedOn` per shop instance |
| `skills` | Yes | Five-slot combat loadout and skill-tree ranks (sanitized on load) |
| **`character`** | **No** | Level, EXP, stats, **worn equipment** (runtime clones), combat HP/shield, **`mapLocation`** |
| **`inventory`** | **No** | Slots, stacks, **gold**, runtime item copies (gems, enchantments on gear) |
| **`professions`** | **No** | Per-profession level / EXP (`progressById`) |
| `upgrade` | No (intentional) | Ephemeral UI: which piece is selected on `/upgrade` |
| `mapBuilder` | No (intentional) | Dev-only map editor state |

With `persistEnabled = true`, a reload therefore **still resets the hero** to `createInitialCharacter()`, inventory to empty or **starter inventory** (`starterInventoryEnabled`), and professions to defaults — while the **task queue**, **quests**, **shops**, and **loadout** restore. That is inconsistent and not a playable long-term save.

Recent features (travel, shops, skills, combat queue, gems/enchants) assume Redux is source of truth; they are only durable if their owning slice is in `PersistedState`.

## Direction (target)

Extend the existing custom persist pipeline (`PersistedState`, `isPersistedState`, `loadPersistedState`, `createPersistMiddleware`, `store` preload) so a **single save blob** round-trips **all player progress** when `persistEnabled` is true. When `persistEnabled` is false, behavior stays as today (no reads/writes; dev-friendly refresh).

### 1. Character slice

Persist enough of `Character` to restore the long-term hero. Minimum:

- **Identity & progression** — `name`, `classId`, `level`, `exp`, growth constants if ever customized (`baseExp`, `expConst`, etc.).
- **Base attributes** — `str`, `sta`, `int`, `dex` (and any future permanent bonuses from skill trees — plan 002).
- **Worn equipment** — full `equipment` slots with **runtime `Item` clones** (same pattern as inventory: gems and `enchantment` live on the item).
- **Map position** — `mapLocation` (`partId`, `row`, `col`) so travel and “where am I” match post-reload.
- **Current combat resources** — `hp`, `shield`, and per-class pools (`resource`, `totalResource`, `resourceConst`).

**Derived stats** (`totalHp`, `atk`, `def`, `critRate`, `travelSpeed`, …) should be **recomputed on load** via `recalculateCharacterCombatStats` (and related helpers) after equipment is applied, so saves stay valid if balance formulas change — persist **sources**, not every cached field, unless migration cost is too high (**to be decided** per field).

**Do not** persist transient battle-only state that tasks already embed in queued fight rows; on load, existing **task reconcile** rules should realign in-progress combat with live character + loadout (same as today when stats change mid-queue).

### 2. Inventory slice

Persist:

- `gold`
- `slots[]` — each filled slot’s **runtime item** (id, amount, equipment gems/enchantment, etc.)

On load:

- Validate item ids against config; drop or quarantine unknown items (**to be decided**).
- Respect stack limits / slot count from current config.
- If `starterInventoryEnabled` is true on a **fresh** store with **no** save, keep today’s dev starter; if a **valid** save exists, **hydrate inventory from save** and ignore starter (**to be decided** explicitly in implementation).

Equipment in inventory and on the character must stay **consistent** (no duplicate instance ids across worn + bag — follow existing equip/unequip clone rules).

### 3. Professions slice

Persist `progressById`:

- Profession id → `{ level, exp, … }` per `ProfessionProgress`.

On load, merge with professions defined in config (add missing ids at level 1, drop unknown profession ids).

### 4. Validation, versioning, and migration

- Extend **`isPersistedState`** with strict validators for character, inventory, and professions (mirror bosses/shops/skills patterns).
- **Older saves** missing new top-level keys: default safely (empty inventory, initial character, full profession table) — same approach as optional `bosses` / `shops` / `skills`.
- When the on-disk shape changes materially, **bump** `persistedStateStorageKey` (e.g. `v2`) or run a one-time migrate function (**to be decided**).
- Consider a small **`persistSchemaVersion`** field inside the JSON for forward-compatible migrations.

### 5. Explicitly out of scope

| Slice | Reason |
| --- | --- |
| `upgrade` | UI selection only; harmless to reset |
| `mapBuilder` | Development tool |
| `app` | Empty placeholder |

**`map` row/col** — may continue as UI-only, or reset to character’s tile on load (**to be decided**); world position belongs on **`character.mapLocation`**.

### 6. Future slices (coordinate with other plans)

When these ship, add them to the same save snapshot (or nested under `character` / `skills`):

- **Skill trees** (plan 002) — learn-skill ranks already persist with `skills`; later upgrade/stat nodes should follow the same snapshot.
- **Combat resource pools** — persist `resource` / `resourceConst` with the character slice when full save ships.
- **Book of Knowledge unlocks** — if gating is added later.

## Related docs

- [architecture.md](../architecture.md) — `src/lib/persist/`, feature slices
- [01-character.md](../features/01-character.md), [05-inventory.md](../features/05-inventory.md), [06-professions.md](../features/06-professions.md) — player-visible state
- [03-tasks.md](../features/03-tasks.md) — queue + reconcile when combat profile changes
- [02-skills.md](../features/02-skills.md) — loadout and skill-tree ranks already persisted
- History: `016` (first persist), `066` (persist tests), `102` (skill loadout)

## Suggested implementation order

1. **Character** (including `mapLocation` + equipment) — unblocks meaningful travel + combat continuity.
2. **Inventory** (gold + slots) — loot, shops, quests, crafting depend on it.
3. **Professions** — smaller surface; same persist machinery.
4. **Tests** — extend `minimalPersistedState`, `isPersistedState`, middleware, and `store` hydration tests; add round-trip fixtures with gems/enchants and queued tasks.
5. **Docs** — update feature bullets and turn **`persistEnabled` to `true`** for production-like builds when ready (**to be decided** with `starterInventoryEnabled` defaults).

## Why change

Without character, inventory, and professions in the save, enabling persistence only preserves **half the game** (queue and meta flags) and breaks player trust. Completing the snapshot is required for a real idle-RPG loop across sessions and matches what [tech-stack.md](../tech-stack.md) already describes for `localStorage` progress.