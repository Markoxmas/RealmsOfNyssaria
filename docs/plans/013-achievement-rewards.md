# 013 — Achievement completion rewards

**Status:** Not implemented

## Problem (today)

- Completing an achievement shows an **unlock toast** and records `unlockedAtByAchievementId`; there is **no gameplay payout**.
- **Quests** already declare `rewards` (item stacks) and `exp` on turn-in; achievements have no parallel **optional grant block** in `achievements.yaml`.
- Designers cannot say “finish Monkey menace → 500 gold + a ring” without hardcoding one-off logic.
- Players have no reason to chase achievements beyond the record and toast beyond intrinsic goals.

## Direction (target)

Add **optional, config-driven rewards** per achievement. When criteria are first satisfied and the achievement unlocks, the game **grants rewards once** (same moment as today’s toast). Rewards are declared in YAML; grants reuse existing domain actions (inventory, character EXP, pets, mounts) where possible.

Behavior reference: [features/10-achievements.md](../features/10-achievements.md). Unlock pipeline: `achievementsSlice` + `unlockThresholdAchievements` / snapshot sync — extend that path, do not scatter grant logic in UI.

### Reward kinds (first slice + extensible)

| Grant type | YAML (illustrative) | Applied via |
| --- | --- | --- |
| **Gold** | `gold: 500` or `{ kind: gold, amount: 500 }` | Inventory gold (same as quest loot / sells) |
| **Character EXP** | `exp: 120` | `character` slice (quest completion pattern) |
| **Items** | `rewards:` list of `{ id, amount }` like quests | Inventory item stacks; validate ids against items pack |
| **Pet unlock** | `petId: moss-gatherer` | `petUnlocked` |
| **Mount unlock** | `mountId: verdant-stag` | `mountUnlocked` |
| **Reputation** (shipped — [14-reputation.md](../features/14-reputation.md)) | `reputationRewards:` `{ reputationId, amount }` on quests only today | Achievements could grant standing via the same grant helper later |
| **Title / cosmetic** | `titleId` or `cosmeticId` | **TBD** — no title system yet |

**Optional achievements** with **no** `rewards` block behave exactly as today (toast only).

### Config shape (illustrative)

Keep a single achievement row; `rewards` is optional and omitted when empty.

```yaml
# achievements.yaml (illustrative)
achievements:
  - id: monkey-slayer-iii
    name: Monkey menace
    description: Defeat 10 monkeys.
    category: combat
    criteria:
      kind: monsterKills
      monsterId: monkey
      target: 10
    rewards:
      gold: 250
      exp: 80
      items:
        - id: monkey-token
          amount: 3
      # mounts: []   # optional list of mountId — TBD: single mount vs list
      # pets: []     # optional petId grants
```

**Parsing:** extend `parseAchievementsConfig` — validate item ids, pet/mount ids, non-negative gold/exp; reject unknown ids. Prefer **one normalized `AchievementRewards` type** in `src/types/achievements/` over ad-hoc fields.

**Design choice (TBD at implementation):**

- **Flat fields** (`gold`, `exp`, `items`, `pets`, `mounts`) vs **polymorphic reward entries** (`rewards: [{ kind: gold, amount }, { kind: item, id, amount }]`). Polymorphic lists scale better if many grant types ship together; flat fields match quests (`rewards` + `exp`) and are easier for authors.

### Grant exactly once

| Concern | Approach |
| --- | --- |
| **Double grant** | Never grant twice for the same `achievementId`. Track `rewardsGrantedAtByAchievementId` (or `rewardsGrantedAchievementIds`) in **persisted** achievements state, set when grants succeed. |
| **Batch unlock** | Multiple achievements unlocking on one event (e.g. 1 / 5 / 10 kill tiers) each grant **their own** rewards if defined. |
| **Retroactive** | Saves that already have `unlockedAt` but no grant flag: on load, **backfill grants once** for achievements with `rewards` in config (**recommended**) so live players are not penalized — **confirm with product** |
| **Inventory full** | Same policy as quest turn-in / loot (**TBD**: block unlock vs grant what fits vs overflow mail — align with existing inventory behavior) |

Do **not** store reward definitions in Redux — only grant flags / timestamps.

### Event integration

1. **Centralize** in one place after unlock is written:
   - Option A: new action `achievementUnlocked({ achievementId, unlockedAtMs })` dispatched from slice when `newlyUnlockedAchievementIds` non-empty; listener grants rewards.
   - Option B: thunk/helper `grantAchievementRewards(achievementId)` called inside reducers’ unlock path via listener middleware (prefer **listener** to keep reducers pure).

2. **Listener** loads `defaultAchievementsById[achievementId].rewards`, calls `applyAchievementRewards(grants)` in `src/lib/achievements/` (no React).

3. **Reuse listeners** where possible:
   - Item/gold gains → existing `achievementInventoryListener` may count obtains toward *other* achievements; ensure grant path does not create infinite loops (**grants from achievements should not re-trigger the same achievement** — usually N/A).

4. **Toast** — extend `AchievementUnlockToast` copy or subtitle to list reward summary (“+250 gold, +3 monkey tokens”) — **stretch**; minimum is grant without UI beyond toast title.

### UI (player-visible)

| Surface | Change |
| --- | --- |
| **Unlock toast** | Optional second line: reward summary |
| **Achievement card** | Show configured rewards (locked preview + granted checkmark when done) |
| **Achievements page** | No “claim” button if grants are automatic on unlock |

Update [features/10-achievements.md](../features/10-achievements.md) when shipped.

### Persistence & sanitization

- Extend `AchievementsState` with `rewardsGrantedAtByAchievementId: Record<string, number>` (or boolean map).
- `sanitizePersistedAchievements` / `isPersistedAchievementsState` / `buildPersistedStateSnapshot` — same pattern as `unlockedAtByAchievementId`.
- Migration: missing key ⇒ treat as not granted; backfill job on hydrate if unlocked + has config rewards.

### Tests

- Parse valid/invalid reward blocks in `parseAchievementsConfig.test.ts`.
- Unlock + grant: mock store — completing criteria dispatches inventory/character/pet/mount updates once.
- Idempotency: second sync does not duplicate items/gold.
- Mirror layout under `test/lib/achievements/` for `applyAchievementRewards` if non-trivial.

### Out of scope (first slice)

- Player-chosen reward branches.
- Achievement reward preview in Book of Knowledge.
- Reducing rewards on repeat tiers (each row is its own achievement with its own grant).
- Cross-achievement “claim all” UI.

### Related docs

- [10-achievements.md](../features/10-achievements.md) — current unlock + toast behavior
- [14-reputation.md](../features/14-reputation.md) — reputation grants from content YAML
- [history/137-achievements_professions_quests_item_types.md](../history/137-achievements_professions_quests_item_types.md) — requirements lists and tabs

### Implementation checklist (when starting)

- [ ] Agree reward schema (flat vs polymorphic) and YAML examples in `achievements.yaml`.
- [ ] Types + parse + loader validation.
- [ ] `applyAchievementRewards` + listener on unlock.
- [ ] Persist grant flags; backfill for already-unlocked saves.
- [ ] Tests; `npm test` / lint / build.
- [ ] Feature doc + `docs/history/NNN-….md` on commit.