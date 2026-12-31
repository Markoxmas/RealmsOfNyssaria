# 011 — Reward-rate buffs (EXP, gold, item drop rate)

**Status:** Not implemented

Companion **pet buff abilities** ([history/132-companion_pet_buff_abilities.md](../history/132-companion_pet_buff_abilities.md)) can raise **combat stats** and **gear ratings** (e.g. `atkSpeed`, `haste`). They do **not** yet change how much **EXP**, **gold**, or **loot** the player earns. This plan adds a **config-driven reward modifier** model so buffs (pets first; same schema for future sources) can increase those rates.

## Problem (today)

- Kill rewards are applied at fixed values from monster YAML:
  - **Gold:** `rollGoldDrop` rolls uniformly in `[lowGold, highGold]` with no player multiplier ([`rollGoldDrop.ts`](../../src/lib/battle/rollGoldDrop.ts)).
  - **Items:** each drop row uses `dropRate ∈ [0, 1]`; `rollItemDrop` succeeds when `random < dropRate` with no bonus ([`rollMonsterItemDrops.ts`](../../src/lib/battle/rollMonsterItemDrops.ts)).
  - **EXP:** kill EXP is `monster.exp` passed through `applyBattleCharacterExpGain` with no multiplier.
- **Pet buff YAML** only accepts `bonuses: CharacterStatBonus[]` and `ratings: PetAbilityRatingBonus[]` — stats like `str` / `haste`, not reward rates ([`petBuffAbility.ts`](../../src/types/pets/petBuffAbility.ts)).
- **UI:** active pet buff icons and tooltips describe combat effects only; the Character stats table has no reward-rate rows.
- **Queue estimates** (`estimateDeterministicBattleTaskDurationMs`, collect-until kill counts) use base drop rates and EXP; reward buffs would change expected yields unless estimates explicitly account for them (**policy TBD** below).

## Direction (target)

Introduce **reward modifiers** as first-class values the character carries at runtime (derived from active buffs and, later, gear/skills/potions). Config expresses **additive bonuses** (e.g. `+0.10` gold rate = +10% gold). Application happens in **one place per reward kind** so battle sim, resume sim, dungeon sim, and task completion stay consistent.

### Reward modifier kinds (v1)

| Modifier id | Affects | Example config value | Application (conceptual) |
| --- | --- | --- | --- |
| **`expRate`** | Kill EXP (battle, dungeon monster kills) | `0.15` → +15% EXP | `gainedExp = floor(monster.exp * (1 + expRate))` |
| **`goldRate`** | Per-kill gold roll | `0.20` → +20% gold | Scale rolled gold: `floor(roll * (1 + goldRate))`, min 0 |
| **`itemDropRate`** | Independent item drop rolls | `0.10` → +10% absolute chance | Effective rate: `min(1, dropRate + itemDropRate)` per row, or multiplicative alt. — **pick one rule** (see decisions) |

**Gather / craft / quest reward EXP or items** — **out of scope for v1** unless trivial to thread the same helper; call out in implementation so battle is the first consumer.

**Scope of “drop rate”:** v1 = **monster item drop table** only (not shop prices, not quest turn-in rewards, not guaranteed quest drops).

### Config shape (pets and shared buff sources)

Extend **buff abilities** with an optional third contribution list alongside `bonuses` and `ratings`:

```yaml
abilities:
  - id: lucky-charm
    type: buff
    name: Lucky Charm
    description: Improves loot and coin from fallen foes.
    icon: buff-lucky-charm
    rewardModifiers:
      - stat: goldRate
        value: 0.12
      - stat: itemDropRate
        value: 0.05
```

- **`rewardModifiers`**: array of `{ stat: RewardModifierStatId, value: number }`, same “flat add to a rate” story as `atkSpeed` on `CharacterStatBonus` (document in YAML comments).
- **Cap in config:** optional per-ability note; global cap enforced in lib (e.g. `itemDropRate` sum capped so effective rate never exceeds 1.0).
- **Parser:** validate stat ids and finite numeric values in `parsePetsConfig` (or shared `parseRewardModifierList`).

Types (conceptual):

- `RewardModifierStatId = 'expRate' | 'goldRate' | 'itemDropRate'`
- `RewardModifierBonus` → `{ stat, value }`
- Aggregate on character: `RewardModifierTotals` (sum per stat from all active sources).

### Runtime and Redux

**Build on existing pet buff activation** (`activeBuffAbilityKeys`, `petBuffAbilityToggled`, loadout filtering):

1. **`getActivePetBuffCombatContributions`** (rename or sibling) also sums **`rewardModifiers`** from active slotted buff abilities.
2. **New derivation** on character slice (or computed selector): `characterRewardModifierTotals` from pets + (later) skill tree / consumables.
3. **Persistence:** include totals’ inputs only (`activeBuffAbilityKeys` already persisted); recompute totals on hydrate like combat stats.

**Reconcile:** when reward modifiers change mid-queue, **re-sim combat tasks** (same as combat stat changes). EXP/gold/items already granted in completed kills stay as simulated; only **forward** rolls use new rates unless product demands full rewind — **default: no rewind** (match combat stat reconcile).

### Application layer (lib, no React)

Single helpers called from all kill paths:

| Helper | Used by |
| --- | --- |
| `applyGoldRateToKillGold(rolled, goldRate)` | `simulateBattleTask`, `resumeBattleTaskSimulation`, `simulateDungeonTask`, `resumeDungeonTaskSimulation` |
| `applyExpRateToKillExp(baseExp, expRate)` | Same sim paths where `applyBattleCharacterExpGain` is called |
| `getEffectiveItemDropRate(baseRate, itemDropRate)` | Inside `rollMonsterItemDrops` / `rollItemDrop` call sites |

**RNG order:** preserve existing `nextRandom()` sequence; only change thresholds/amounts so replay/resume tests remain stable aside from intended rate changes.

**Deterministic estimate:** option A — use **zeroed** reward modifiers for duration/kill-count Est. (document in feature docs); option B — pass current modifiers into collect-until expected-kill math — **to be decided** (B is more accurate but couples Est. to loadout).

### UI

- **Companions → pet detail:** ability rows list reward lines (reuse formatter pattern from `formatCharacterStatBonusTooltipLine` → `formatRewardModifierLine`).
- **Character page:** optional rows under stats (EXP rate, Gold rate, Drop rate) when total ≠ 0; or tooltip-only on buff icons — **to be decided** (icons already show for active pet buffs; extend `PetBuffHoverTooltip` / stat line builder).
- **Battle:** same active buff row as today; tooltips mention reward effects when present.

### Content (sample pets)

After mechanics ship, assign **reward modifiers** to 1–2 existing pets (e.g. moss-gatherer → small `itemDropRate`; starling-familiar → `expRate`) without removing current combat buffs on other pets — pets can mix `bonuses`, `ratings`, and `rewardModifiers` up to three abilities.

### Tests

- Unit: aggregation of modifiers from multiple active buff keys; caps on `itemDropRate`.
- Unit: `applyGoldRateToKillExp` edge cases (0, large bonus, floor behavior).
- Battle sim: fixed RNG seed with `goldRate` / `itemDropRate` changes expected gold and drop counts.
- Redux: toggle buff → character totals update → listener fires reconcile (smoke).
- Persist: hydrate with active keys → totals restored.

### Future sources (not v1 implementation)

Same `rewardModifiers` list on:

- Skill tree nodes
- Consumable buff potions (timed buff state — separate from combat consumables)
- Equipment enchants / set bonuses

Keep **one aggregation function** (`getCharacterRewardModifierTotals`) that accepts contributions from pets + skills + … so v1 pet-only wiring does not block expansion.

## Design decisions still needed

| Topic | Options / notes |
| --- | --- |
| **Item drop stacking** | **Additive** on probability (`min(1, rate + bonus)`) vs **multiplicative** (`1 - (1-rate)*(1-bonus)`). Additive is easier to explain in tooltips. |
| **Global caps** | Per-stat max (e.g. `itemDropRate` sum ≤ 0.5) vs hard cap at 100% drop. |
| **Display** | Show as `+12%` in UI; store as `0.12` in YAML. |
| **Gather / profession** | Defer vs include `gatherYield` modifier in v1. |
| **Quest kill credit** | Unaffected; only rewards change. |
| **Est. / collect-until** | Ignore vs apply reward modifiers in expected drops. |
| **Book of Knowledge** | Show “your drop rate” on monster pages — nice follow-up, not v1. |

## Suggested implementation order

1. Types + YAML parse + tests for `rewardModifiers` on pet buff abilities.
2. `getCharacterRewardModifierTotals` + wire pet active buffs; extend tooltips / ability detail UI.
3. Lib helpers + battle/dungeon sim integration + sim tests.
4. Character stats rows (if product chooses visible totals).
5. Sample pet content + `docs/features/` companions section + `docs/history/` on ship.

## References

- Shipped: [Companions / pets UI](../history/130-companions_pets_page.md) (nav + loadout), [Pet buff abilities](../history/132-companion_pet_buff_abilities.md).
- Code: [`getCharacterExtraCombatContributions.ts`](../../src/lib/character/getCharacterExtraCombatContributions.ts), [`getActivePetBuffCombatContributions.ts`](../../src/lib/pets/getActivePetBuffCombatContributions.ts), [`simulateBattleTask.ts`](../../src/lib/battle/simulateBattleTask.ts).