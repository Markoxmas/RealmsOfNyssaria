# 001 — Achievement system

**Status:** In progress — monster-kill achievements, counters, persistence, and Achievements page UI shipped; other criteria kinds still planned.

## Problem (today)

- Progress is visible only in **immediate UI** (inventory, quest log, boss respawn timer, profession levels). There is no **long-term record** of milestones across combat, gear, wealth, and quests.
- Kill counts during a task (`grantedKills` on battle/dungeon/boss tasks) are **per-queue-row** context, not lifetime stats.
- **Boss defeats** update respawn availability in the bosses slice (`bossDefeated`) but do not distinguish **first kill** vs repeat farming for display or rewards.
- **Equipment tier** and **gold** can be inspected on Character / Inventory, but nothing celebrates “full tier-3 kit” or “10,000 gold banked”.
- **Quest completions** flow through `questCompleted` into character, inventory, and quests state without a generic **“N quests done”** tracker for meta goals.
- Designers cannot add new goals without new Redux fields and UI each time; world rules belong in **YAML**, not scattered hardcoding.

## Direction (target)

A **config-driven achievement system**: authors define achievements in YAML; the runtime maintains **counters and unlock state**; players browse progress on a dedicated **Achievements** page linked from the main side menu.

Achievements are **declarative** (`criteria` + thresholds). Gameplay code emits **domain events** (or updates **stat counters**) when things happen; one achievements layer evaluates rules and unlocks entries. Same pattern as quests, but meta / optional / collectible rather than narrative objectives.

### Achievement kinds (first wave + extensible)

| Criteria family | Example achievement | Data source |
| --- | --- | --- |
| **Monster kills (lifetime)** | Slay 100 × `monkey` | Increment on each kill granted from battle sim (map fights), same monster id as `monsters.yaml` |
| **Dungeon clears** | Complete `castle-of-dungeons` 10 times | One increment per **finished dungeon task** (full chain), per `dungeonId` |
| **Boss kills** | Defeat `dragon` **once** (first kill) | `bossDefeated` / boss task completion; optional separate id for **repeat** tiers (10×, 100×) |
| **Boss kills (count)** | Defeat `dragon` 25 times | Same counter as above with higher threshold |
| **Quests completed** | Finish 5 quests (any) | `questCompleted` |
| **Specific quest** | Complete `pirate-trouble` | `questCompleted` filtered by `questId` |
| **Gold held** | Have **≥ 10,000** gold in inventory | Snapshot of current gold (`character` / currency); re-check on gold change |
| **Gold earned lifetime** | Earn 50,000 gold total | Running counter on gold **gains** (loot, sells if applicable) — **to be decided** vs held-only |
| **Character level** | Reach level 20 | `character.level` |
| **Full equipment tier** | Have **every equipped slot** at tier **≥ 3** | Derive from equipped instances + gear tier in item config |
| **Gear slot tier** | Equip a tier-3 weapon | Single-slot check on equip |
| **Gathering actions** | Chop 500 palm logs | Profession/gather task completions per item id — **stretch** after combat milestones |
| **Crafting** | Craft 50 iron bars | Craft task completions — **stretch** |

New criteria types should be addable by extending a small **registry** in `src/lib/achievements/` without rewriting the whole page.

### Config shape (illustrative)

```yaml
# achievements.yaml (illustrative)
achievements:
  - id: monkey_slayer_i
    name: Monkey botherer
    description: Defeat 10 monkeys.
    icon: monkeyBadge          # asset id — to be decided (reuse item icons vs badges/)
    category: combat
    criteria:
      kind: monsterKills
      monsterId: monkey
      target: 10
  - id: dragon_first_blood
    name: Dragon? What dragon?
    description: Defeat the dragon boss once.
    category: bosses
    hidden: false              # hidden until unlocked — optional
    criteria:
      kind: bossKills
      bossId: dragon
      target: 1
  - id: tier_three_full_set
    name: Properly geared
    description: Wear tier 3 or higher in every equipment slot.
    category: gear
    criteria:
      kind: allEquippedSlotsMinTier
      tier: 3
  - id: nest_egg
    name: Nest egg
    description: Hold at least 10,000 gold.
    category: wealth
    criteria:
      kind: goldHeld
      target: 10000
```

**Categories** drive UI grouping (Combat, Dungeons, Bosses, Quests, Gear, Wealth, Exploration, …). **Rewards** (title, gold, item, cosmetic) are **optional v2** — first slice can be **unlock + notification only** (**to be decided**).

### Runtime state

| State | Purpose | Persistence |
| --- | --- | --- |
| **`counters`** | Lifetime totals keyed by stat id (e.g. `monsterKills:monkey`, `dungeonClears:castle-of-dungeons`, `bossKills:dragon`, `questsCompleted`) | Yes, with other progress |
| **`unlockedAtByAchievementId`** | ISO/ms timestamp when each achievement first met criteria | Yes |
| **`seenAchievementIds`** (optional) | “New” badge cleared in UI | Optional |

**Do not** store full achievement definitions in Redux — load from config like monsters and quests.

**Progress display:** for threshold achievements, `progress = min(counter, target)` and `unlocked = counter >= target` (or boolean eval for snapshot criteria like gold held / full tier set).

### Event integration (where to hook)

Prefer **listening to existing domain actions** in an achievements slice `extraReducers` or a **listener middleware** (same pattern as `combatQueueListener` listening to `questCompleted`):

| Event / moment | Counter or evaluation |
| --- | --- |
| Battle/dungeon/boss kill grants (`flushTaskProgressToNow`, combat deferred rewards, `grantedKills` updates) | +N kills per `monsterId`; dungeon +1 clear on full dungeon completion; boss +1 on boss kill |
| `bossDefeated` | Boss kill counter; first-kill achievements |
| `questCompleted` | +1 global; +1 per `questId` |
| Gold inventory changes | Re-evaluate `goldHeld` achievements |
| `equipment` equip/unequip | Re-evaluate tier / full-set achievements |
| Character level-up | Re-evaluate level achievements |

Centralize **kill attribution** in one helper (`recordMonsterKill(monsterId, count)`) so battle, dungeon, and boss paths do not triple-count incorrectly — **to be decided** whether dungeon chain counts as one clear only at task end vs per-monster kills for kill-type achievements (both are useful; document in criteria).

### Achievements UI

- New route e.g. **`/achievements`** and entry in **`mainNavItems`** (side / bottom nav with Character, Tasks, Map, …).
- Page sections: **category tabs or headings**, list rows with **name**, **description**, **progress bar** (locked), **unlocked date** (unlocked).
- **Hidden** achievements: show as “???” until unlocked if `hidden: true` in config.
- **Achievement unlocked** toast at top of screen (fade in/out, ~3s) — shipped.

No achievement authoring UI in v1; use YAML + optional dev cheat to reset counters.

### Book of Knowledge (optional)

Cross-link unlocked achievements from relevant catalog entries (“Related achievements”) — **stretch**; not required for first slice.

## Layers (when implemented)

| Layer | Role |
| --- | --- |
| `achievements.yaml` + loader | Achievement ids, copy, categories, criteria payloads |
| `src/lib/achievements/` | Parse config; **evaluate** criteria; map events → counter updates; pure tests |
| `src/features/achievements/` | Redux: counters, `unlockedAtByAchievementId`; reducers/listeners on domain actions |
| `src/app/persistEnabled.ts` | Persist achievements slice with character/inventory (if saves enabled) |
| `src/pages/achievements/` + components | List UI, progress, filters |
| `src/lib/mainNavItems.ts` + `router.tsx` | Nav label + route |
| `docs/features/` | New feature doc when player-visible behavior ships |

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Rewards | Cosmetic / unlock-only vs gold or items on unlock |
| Lifetime vs per-character | Single save = one character today; achievements per save slot |
| Dungeon semantics | Kill achievements per monster in chain vs one “clear” per run |
| Gold | **Held** threshold vs **lifetime earned** (or both criteria kinds) |
| Hidden achievements | Default off vs on for bosses |
| Retroactive unlock | On first load after ship, scan current state (level, gold, equipment) vs counters start at zero |
| Icons | Badge assets under `public/assets/` vs reuse item/monster icons |
| Notification | Modal, toast, or achievements page only |

## Suggested implementation order

1. **Config + types** — `achievements.yaml` schema, loader, Vitest for parse/validate criteria kinds.
2. **Counter model + lib** — `evaluateAchievement`, increment helpers, fixtures for monster/dungeon/boss/quest criteria.
3. **Redux slice** — wire kill/quest/boss/gold/equip/level listeners; persistence.
4. **Retroactive pass** (if product wants) — one-time reconcile from current state when slice is empty.
5. **Achievements page + nav** — read-only list with progress.
6. **Polish** — hidden achievements, unlock notification, sample content pack in default config.
7. **Docs** — `docs/features/NN-achievements.md`, architecture nav table.

## Related docs

- [03-tasks.md](../features/03-tasks.md) — combat kill grants, dungeon/boss task completion
- [01-character.md](../features/01-character.md) — level, equipment slots, tier
- [05-inventory.md](../features/05-inventory.md) — gold, items
- [08-quests.md](../features/08-quests.md) — `questCompleted`
- [architecture.md](../architecture.md) — `mainNavItems`, Redux layers
- [008-goal-based-queue-tasks.md](008-goal-based-queue-tasks.md) — future goals may overlap with achievement counters (share stat ids where possible)

## Why change

Achievements give **visible long-term goals** and a place to surface stats the engine already almost tracks. Config-driven criteria let you add “kill 1,000 pirates” or “tier-5 full set” without new code paths each time, and a dedicated nav item makes the system discoverable without cluttering Tasks or Quests.