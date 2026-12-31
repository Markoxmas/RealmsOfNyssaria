# 012 — Reputation (faction standing)

**Status:** Not implemented

## Problem (today)

- **Gold** is the only broad **currency-like** progression number on the character (`inventory.gold`); it is not an inventory item.
- **Quests**, **kills**, and **map activities** do not grant **standing** with factions, regions, or NPC groups that the player can spend or display later.
- Designers cannot define “earn 50 Standing with the Mariners’ Guild for finishing this quest” or “+1 Reputation per pirate kill” without new one-off fields and UI each time.
- **Achievements** track lifetime milestones; **reputation** is a separate idea — ongoing relational currency you might spend at vendors, unlock dialogue, or gate content (**exact uses TBD**).

## Direction (target)

Introduce **reputation** as **config-defined score tracks** (like currencies, but multiple named meters). The runtime holds **current reputation per reputation id**; gameplay **events** (quest complete, monster kill, future gather/dungeon hooks) apply **reputation grants** declared in YAML.

World rules stay in config; Redux (or equivalent progress slice) holds totals; UI shows standing where it matters (Character, Inventory header, faction NPCs, dedicated panel — **TBD**).

### Reputation vs gold vs achievements

| Concept | Role | Typical change |
| --- | --- | --- |
| **Gold** | Spendable currency for shops | +loot / −buy; one pool |
| **Reputation** | Standing with a faction / group (multiple pools) | +grants from content; optional −spend or decay later |
| **Achievements** | One-time milestones | Unlock + toast; not spent |

Reputation ids are **stable strings** in config (e.g. `mariners-guild`, `verdant-marches`, `pirates-hunted`). Same pattern as achievement counters, but values are **current standing**, not one-off unlock flags.

### Config shape (illustrative)

**Catalog** — define reputation tracks (display name, optional icon, optional min/max cap):

```yaml
# reputations.yaml (illustrative)
reputations:
  - id: mariners-guild
    name: Mariners' Guild
    icon: rep-mariners
    description: Standing with dock workers and ship captains.
    # min: 0
    # max: null   # uncapped — TBD
```

**Grants** — attach to existing content; authors reference `reputationId` + `amount`:

```yaml
# quests.yaml (illustrative reward block)
reputationRewards:
  - reputationId: mariners-guild
    amount: 25

# monsters.yaml or map activities (illustrative)
reputationOnKill:
  - reputationId: pirates-hunted
    amount: 1
```

**Quests** — grant on `questCompleted`. **Monsters** — grant per kill (same kill pipeline as EXP/loot, or listener on `battleKillsCompleted` — **TBD** to avoid double-count). **Dungeons / bosses / gather** — extend same grant schema when needed.

Optional **requirements** later: shop stock, quest availability, or dialogue gated by `reputationId >= N` (**not required for first slice**).

### Runtime state

| State | Purpose | Persistence |
| --- | --- | --- |
| **`reputationById`** | Current score per config reputation id | Yes, with character progress |
| **Grant log** (optional dev) | Audit recent changes | No |

Do **not** store reputation definitions in Redux — load from `reputations.yaml` like items and monsters.

Negative reputation (**hated** factions) — **TBD** (allow negative values vs floor at 0).

### Event integration (where to hook)

Prefer **declarative grants in content YAML** + **one lib helper** `applyReputationGrants(grants, context)` called from existing domain moments:

| Moment | Source of grants |
| --- | --- |
| `questCompleted` | Quest `reputationRewards` |
| Kill grants | Monster `reputationOnKill` × kill count |
| Future: dungeon clear, boss first kill, hand-in NPC | Same grant list type |

Centralize so battle, dungeon, and boss paths do not triple-apply unless configured.

### UI (first slice + later)

- **Minimum:** show reputation totals somewhere visible (e.g. Character sheet section or Inventory-adjacent **Currencies** strip: gold + reputation rows).
- **Later:** faction tab, vendor “standing” tooltip, quest list “+25 Mariners’ Guild” on rewards.
- **Toasts** on large gains — optional; achievements already use unlock toasts.

### Achievements overlap

The achievements system ([features/10-achievements.md](../features/10-achievements.md)) may later add **`reputationHeld`** or **`reputationEarned`** criteria; share **reputation ids** between systems so one YAML catalog backs both.

## Layers (when implemented)

| Layer | Role |
| --- | --- |
| `reputations.yaml` + loader | Reputation id catalog (name, copy, caps) |
| Content YAML | `reputationRewards` / `reputationOnKill` on quests, monsters, etc. |
| `src/lib/reputation/` | Parse grants; apply and clamp; pure tests |
| `src/features/reputation/` | Redux: `reputationById`; reducers on quest/kill events |
| Persistence | Include reputation slice when saves enabled |
| UI | Display totals; quest reward lines when grants exist |
| `docs/features/` | Player-visible behavior when UI ships |

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Caps | Per-reputation max, global, or uncapped |
| Spending | Reputation as currency at special vendors vs display-only standing |
| Decay / loss | Passive decay, betrayal quests, PvP — likely v2 |
| Kill semantics | Per-kill vs per-unique-monster; dungeon chain counting |
| Starter values | All zero vs story-based starting standing |
| Multiple grants per kill | Stack several reputation rows on one monster |

## Suggested implementation order

1. **Catalog + types** — `reputations.yaml`, loader, Vitest.
2. **Redux + persistence** — `reputationById`, sanitize on load.
3. **Quest grants** — smallest vertical slice (one quest, one reputation).
4. **Kill grants** — wire monster YAML through battle kill pipeline.
5. **UI** — currency strip or Character section.
6. **Content pass** — sample factions for default world.
7. **Docs** — feature doc + plan status update.

## Related docs

- [06-inventory.md](../features/06-inventory.md) — gold as currency
- [10-achievements.md](../features/10-achievements.md) — separate milestone system
- [08-quests.md](../features/09-quests.md) — quest completion flow
- [10-achievements.md](../features/10-achievements.md) — possible future reputation criteria
- [architecture.md](../architecture.md) — config → `lib/` → Redux → UI

## Why change

Reputation gives **relational progression** beyond gold and gear: finishing quests and hunting specific foes can mean something to in-world groups. A **single config-driven grant model** lets you add factions and rewards without new code per faction, and keeps room for vendors, gates, and achievements that reference the same reputation ids.