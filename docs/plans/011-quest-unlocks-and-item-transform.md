# 011 — Quest unlock conditions and equipment transform turn-in

**Status:** Not implemented

## Problem (today)

- **Available Quests** lists every quest from [`quests.yaml`](../../src/config/default/yaml/quests.yaml) that has **no** runtime entry yet (`QuestsPage` filters `!entries[quest.id]` only). There is **no** level gate, prerequisite quest, achievement, reputation floor, or gear check.
- **Accept** (`questAccepted`) does not validate visibility rules either — any quest the player can open can be accepted.
- **Completion** grants `rewards`, `exp`, and standing; [`getQuestItemsToConsume`](../../src/lib/quests/getQuestItemsToConsume.ts) only removes stacks for **`collect`** assignments (quest **item** ids). There is **no** path to turn in an **equipment instance** (with fusion, gems, enchant) and receive a **different equipment template** on the same slot.
- **Transform / ascend** gear via quests is not wired in code (covered by Part B below).

## Direction (target)

1. **Config-driven unlock rules** on each quest decide whether it appears under **Available** (and whether **Accept** is allowed).
2. Optional **equipment transform** on turn-in: player sacrifices a **specific upgraded piece** and receives a **new item id** (ascended weapon, etc.), with clear migration rules for sockets, enchant, and fusion.

Keep both systems **YAML-first**, evaluated in **`src/lib/`**, with Redux reacting to the same predicates achievements already use (quest completed, inventory, character level, achievement status).

---

## Part A — Quest visibility / unlock conditions

### Unlock condition families

All conditions on a quest are **AND**ed unless config explicitly adds an `or` group later (out of scope for v1 — use a flat `requirements` list).

| Kind | Example | Data source at runtime |
| --- | --- | --- |
| **`characterLevel`** | Character level ≥ **30** | `state.character.character.level` |
| **`questCompleted`** | Finished **`forge-the-bars`** | `state.quests.byId[questId].status === 'completed'` (mirror achievement `questCompleted`) |
| **`achievementCompleted`** | Completed achievement **`tier-1-weapon-master`** | `state.achievements.byId[id].status === 'completed'` |
| **`reputationAtLeast`** | **`kingdom-crown`** standing ≥ **5000** | `state.reputation` (optional; not requested explicitly but cheap to add alongside) |
| **`equipmentEquipped`** | Wearing **`crystal-blade`** with optional upgrade thresholds | `state.character.character.equipment` + instance on slot |

**`equipmentEquipped`** is the gear gate for ascension quest lines. Suggested payload:

| Field | Meaning |
| --- | --- |
| `itemId` | Equipment **template** id (required) |
| `minFusionLevel` | Instance `fusionLevel` ≥ N (optional) |
| `minFusionCapReached` | `fusionLevel === template.fusion` (optional boolean) |
| `requiresEnchantment` | Instance has `enchantment` set (optional boolean) |
| `minFilledGemSockets` | Count of non-empty `gems[]` ≥ N (optional) |
| `slotId` | If set, only check that equipment slot; else any worn piece matching `itemId` |

**Evaluation note:** Unlock checks use **worn** gear only unless product later adds “in inventory” variants. Transform turn-in (Part B) must also accept **inventory** + **upgrade-slot** selection when the piece is not equipped.

### Visibility vs hidden

| Mode | Behavior |
| --- | --- |
| **`hiddenUntilUnlocked`** (default **true**) | Quest **omitted** from all lists until unlock passes; no spoiler row. |
| **`visibleWhenLocked`** (opt-in per quest) | Show in Available with **locked** styling + reason (“Requires level 30”) but **Accept** disabled. |

Product default for ascension chains: **hidden** until the player equips the source weapon (or completes the prior quest in the chain).

### Config shape (sketch)

On [`Quest`](../../src/types/quests/quest.ts):

```yaml
# quests.yaml (example)
- id: ascend-crystal-blade
  title: Blade of the Ascendant
  unlock:
    hiddenUntilUnlocked: true
    requirements:
      - kind: characterLevel
        minLevel: 25
      - kind: questCompleted
        questId: forge-the-bars
      - kind: achievementCompleted
        achievementId: verdant-marches-quests
      - kind: equipmentEquipped
        itemId: crystal-blade
        minFusionLevel: 4
        requiresEnchantment: true
        minFilledGemSockets: 2
  # ... assignments, rewards, transform (Part B)
```

Parser lives beside quest loading (`parseQuestUnlockRequirements` in `src/lib/quests/`), with one type file per requirement kind under `src/types/quests/unlock/`.

### Runtime API

- **`isQuestUnlocked(quest, context)`** — pure function; `QuestUnlockContext` bundles level, quest entries, achievement entries, reputation, worn equipment instances, items by id.
- **`selectUnlockedAvailableQuests`** — replaces raw filter on `QuestsPage`.
- **Accept guard** — `questAccepted` thunk (or `QuestPage`) rejects when `!isQuestUnlocked` even if player deep-links `/quests/:id`.
- **Re-evaluation** — when level, quest completion, achievement completion, equip, fusion, gem socket, or enchant changes, Available list updates without extra persistence (unlock is derived, not stored).

### UI

- **Quest list** — only unlocked quests in Available (per visibility mode).
- **Quest detail** — when `visibleWhenLocked`, show **requirements** checklist (same pattern as multi-requirement achievements).
- **Book of Knowledge / map pins** — optionally hide quest links until unlocked (**TBD**; keep scope to Quests UI first).

### Tests

- Parser fixtures for each requirement kind.
- `isQuestUnlocked` matrix: level edge, prerequisite quest missing vs completed, achievement incomplete, wrong item equipped, fusion one below threshold.
- Quests page integration: accepted quest stays in Ongoing even if player later unequips gear (no revoke mid-quest unless product asks).

---

## Part B — Equipment transform (exchange on completion)

### Player fantasy

Player invests in **`crystal-blade`** (fusion, gems, enchant), finishes a hard quest, and **turns in that exact piece** to receive **`ascendant-crystal-blade`** — new name, art, stats, possibly higher fusion cap — without keeping two weapons.

### Config shape (sketch)

Either top-level on the quest or nested under `turnIn`:

```yaml
transform:
  sourceItemId: crystal-blade          # template id to sacrifice
  resultItemId: ascendant-crystal-blade # template id granted
  # Optional matchers — all must pass on the chosen instance (defaults: sourceItemId only)
  minFusionLevel: 4
  requiresEnchantment: true
  migrateGems: true                    # copy socketed gems to result instance
  migrateEnchantment: true
  migrateFusionLevel: false            # usually reset on ascend; product per line
  resultFusionLevel: 0                 # explicit starting fusion on new template
```

**Alternative:** `assignments` entry `type: turnInEquipment` with `targetId: crystal-blade` and transform block — only add if it keeps progress UI consistent (“Turn in upgraded Crystal Blade 1/1”). **Recommendation:** dedicated `transform` block + UI on quest detail, not mixed into kill/gather counts.

### Turn-in flow (UX)

1. Quest is **ongoing**; assignments (kills, etc.) complete as today.
2. **Complete** button stays disabled until:
   - All assignments satisfied, **and**
   - Player **selected a sacrifice instance** (if quest has `transform`).
3. Selection UI on quest detail:
   - List eligible instances: worn matching slot, inventory stacks with `EquipmentItem` payloads, same rules as Upgrade fuse donors + upgrade keeper location.
   - Show tooltip preview: stats before → after template.
4. On **Complete**:
   - Validate instance still matches `transform` matchers.
   - **Remove** source instance (unequip first if worn; recalc stats).
   - **Grant** new `EquipmentItem` for `resultItemId` per migration flags.
   - Apply normal `rewards` / `exp` / reputation.
   - Dispatch extended `questCompleted` payload: `equipmentTransform: { sacrificedEquipmentItemId, resultItem, locationHint }`.

### Redux / persistence

- Extend [`questCompleted`](../../src/features/quests/questCompleted.ts) (or companion action) so `inventorySlice` + `characterSlice` handle sacrifice/grant atomically (same transaction pattern as fusion on worn gear).
- New runtime ids for granted equipment use existing instance id generation.
- Save migration: result piece persists `fusionLevel`, `gems`, `enchantment` per config.

### Edge cases

| Case | Rule |
| --- | --- |
| Player sells source item mid-quest | Complete stays disabled until another eligible instance exists |
| Multiple eligible copies | Player must pick one; others untouched |
| Result does not fit inventory | Block complete with message; or auto-equip if source was worn (**TBD**, prefer auto-equip to worn slot when transform was equipped) |
| Source template ≠ `sourceItemId` | Reject |
| Transform quest without assignments | Allowed (turn-in-only pinnacle) — **TBD** |

### Content hook

One vertical slice in YAML: mage **`crystal-blade`** → **`ascendant-crystal-blade`**, gated by Part A unlock on max fusion + enchant, objectives reuse existing monsters/dungeons.

---

## What already exists (build on)

| Area | Shipped |
| --- | --- |
| Quest list / detail / accept / complete | Yes — [09-quests.md](../features/09-quests.md) |
| Assignment types kill / gather / craft / collect | Yes |
| Collect turn-in consumes quest **items** only | Yes — `getQuestItemsToConsume` |
| Achievement criteria `questCompleted` | Yes — reuse snapshot / progress patterns in `src/lib/achievements/` |
| Equipment instances fusion / gems / enchant | Yes — [07-upgrade.md](../features/07-upgrade.md) |
| Fusion donor / keeper location handling | Yes — pattern for worn vs inventory |
| Equipment transform on quest complete | Not implemented (Part B) |

**Not shipped:** quest unlock config, unlock evaluation, locked UI, equipment transform turn-in, or ascend result templates.

---

## Implementation order (suggested)

1. **Types + parser** — `unlock.requirements[]`, optional `transform` block; failing fast on unknown kinds.
2. **`isQuestUnlocked` + tests** — lib-only with fixture contexts.
3. **Quests UI + accept guard** — Available filter, optional locked row, requirement checklist.
4. **Transform selection UI** — eligible instance list on quest detail.
5. **`completeQuest` + reducers** — sacrifice/grant with migration flags; worn-slot recalc.
6. **Content** — one ascend quest line + `ascendant-*` equipment template.
7. **Docs** — [09-quests.md](../features/09-quests.md), [05-inventory.md](../features/05-inventory.md) if turn-in rules affect inventory; feature history on ship.

---

## Out of scope (first delivery)

- OR-groups / expression trees for unlock logic (keep flat AND list).
- Unlocking quests from **inventory possession** without equip (add `equipmentOwned` later if needed).
- Partial transform refunds or failed ascend RNG.
- Retroactive hiding of quests already accepted before patch (ongoing entries grandfathered).

---

## Related docs

- [07-upgrade.md](../features/07-upgrade.md) — shipped gems, enchants, fusion
- [09-quests.md](../features/09-quests.md) — current player flows
- [10-achievements.md](../features/10-achievements.md) — multi-requirement UI precedent
- [07-upgrade.md](../features/07-upgrade.md) — instance fields used in matchers
- [v1-plans.md](../v1-plans.md) — quest + gear scope

## Why this plan

Ascension and gated chase quests need **two** primitives: **who sees the quest** (progression pacing) and **how upgraded gear converts** into the next template (identity shift without duplicate power paths). Centralizing both in config keeps content authors out of React and aligns with the achievement and fusion systems already in the codebase.